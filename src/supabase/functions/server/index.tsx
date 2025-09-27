import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize storage buckets on startup
async function initializeBuckets() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const requiredBuckets = [
      'make-8c375476-datasets',
      'make-8c375476-images',
      'make-8c375476-otoliths',
      'make-8c375476-sequences'
    ];

    for (const bucketName of requiredBuckets) {
      const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
      if (!bucketExists) {
        await supabase.storage.createBucket(bucketName, { public: false });
        console.log(`Created bucket: ${bucketName}`);
      }
    }
  } catch (error) {
    console.error('Error initializing buckets:', error);
  }
}

// Initialize buckets
initializeBuckets();

// Middleware to verify user authentication
async function verifyAuth(c: any, next: any) {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return c.json({ error: 'Unauthorized - No token provided' }, 401);
  }

  try {
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (error || !user?.id) {
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }
    c.set('userId', user.id);
    c.set('userEmail', user.email);
    await next();
  } catch (error) {
    console.error('Auth verification error:', error);
    return c.json({ error: 'Unauthorized - Auth verification failed' }, 401);
  }
}

// Health check endpoint
app.get("/make-server-8c375476/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

// User authentication endpoints
app.post("/make-server-8c375476/auth/signup", async (c) => {
  try {
    const { email, password, name, role = 'researcher' } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ user: data.user, message: 'User created successfully' });
  } catch (error) {
    console.error('Signup error:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Dataset management endpoints
app.get("/make-server-8c375476/datasets", verifyAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const datasets = await kv.getByPrefix(`dataset:${userId}:`);
    return c.json({ datasets });
  } catch (error) {
    console.error('Error fetching datasets:', error);
    return c.json({ error: 'Failed to fetch datasets' }, 500);
  }
});

app.post("/make-server-8c375476/datasets", verifyAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const datasetData = await c.req.json();
    
    const datasetId = `dataset:${userId}:${Date.now()}`;
    const dataset = {
      id: datasetId,
      userId,
      ...datasetData,
      createdAt: new Date().toISOString(),
      status: 'uploaded'
    };

    await kv.set(datasetId, dataset);
    return c.json({ dataset, message: 'Dataset uploaded successfully' });
  } catch (error) {
    console.error('Error uploading dataset:', error);
    return c.json({ error: 'Failed to upload dataset' }, 500);
  }
});

// File upload endpoint
app.post("/make-server-8c375476/upload", verifyAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const fileType = formData.get('type') as string;
    
    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    const bucketName = `make-8c375476-${fileType || 'datasets'}`;
    const fileName = `${userId}/${Date.now()}_${file.name}`;
    
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file);

    if (error) {
      console.error('File upload error:', error);
      return c.json({ error: 'Failed to upload file' }, 500);
    }

    // Create signed URL for access
    const { data: urlData } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(fileName, 3600); // 1 hour expiry

    return c.json({ 
      filePath: data.path,
      signedUrl: urlData?.signedUrl,
      message: 'File uploaded successfully' 
    });
  } catch (error) {
    console.error('Upload error:', error);
    return c.json({ error: 'Internal server error during upload' }, 500);
  }
});

// Species identification endpoint
app.post("/make-server-8c375476/identify-species", verifyAuth, async (c) => {
  try {
    const { imageData, analysisType } = await c.req.json();
    
    // Simulate AI species identification
    const results = {
      species: "Sardinella longiceps",
      confidence: 0.92,
      alternativeMatches: [
        { species: "Sardinella albella", confidence: 0.15 },
        { species: "Sardinella fimbriata", confidence: 0.08 }
      ],
      analysisId: `analysis_${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    return c.json({ results });
  } catch (error) {
    console.error('Species identification error:', error);
    return c.json({ error: 'Failed to identify species' }, 500);
  }
});

// Morphometric analysis endpoint
app.post("/make-server-8c375476/morphometric-analysis", verifyAuth, async (c) => {
  try {
    const { imageData, measurementType } = await c.req.json();
    
    // Simulate morphometric analysis
    const measurements = {
      length: 12.4 + Math.random() * 2,
      width: 8.2 + Math.random() * 1.5,
      area: 78.3 + Math.random() * 10,
      perimeter: 34.5 + Math.random() * 5,
      estimatedAge: Math.floor(Math.random() * 5) + 2,
      confidence: 0.94 + Math.random() * 0.05,
      analysisId: `morpho_${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    return c.json({ measurements });
  } catch (error) {
    console.error('Morphometric analysis error:', error);
    return c.json({ error: 'Failed to analyze morphometrics' }, 500);
  }
});

// Environmental data correlation endpoint
app.get("/make-server-8c375476/environmental-correlation", verifyAuth, async (c) => {
  try {
    const species = c.req.query('species');
    const location = c.req.query('location');
    
    // Simulate environmental correlation data
    const correlationData = {
      species,
      location,
      temperatureCorrelation: 0.75 + Math.random() * 0.2,
      salinityCorrelation: 0.68 + Math.random() * 0.25,
      chlorophyllCorrelation: 0.82 + Math.random() * 0.15,
      abundanceData: Array.from({ length: 12 }, (_, i) => ({
        month: i + 1,
        abundance: Math.floor(Math.random() * 1000) + 500,
        temperature: 26 + Math.random() * 5,
        salinity: 34 + Math.random() * 2
      }))
    };

    return c.json({ correlationData });
  } catch (error) {
    console.error('Environmental correlation error:', error);
    return c.json({ error: 'Failed to get environmental correlation' }, 500);
  }
});

// User profile and role management
app.get("/make-server-8c375476/user/profile", verifyAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const userEmail = c.get('userEmail');
    
    const userProfile = await kv.get(`user_profile:${userId}`);
    
    return c.json({ 
      profile: userProfile || { 
        id: userId, 
        email: userEmail, 
        role: 'researcher',
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('User profile error:', error);
    return c.json({ error: 'Failed to get user profile' }, 500);
  }
});

app.put("/make-server-8c375476/user/profile", verifyAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const profileData = await c.req.json();
    
    await kv.set(`user_profile:${userId}`, {
      ...profileData,
      id: userId,
      updatedAt: new Date().toISOString()
    });
    
    return c.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Profile update error:', error);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

Deno.serve(app.fetch);