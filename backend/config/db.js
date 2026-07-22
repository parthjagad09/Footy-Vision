import mongoose from "mongoose";

const connectDB = async () => {
  const primaryUri = process.env.MONGODB_URI;
  const localUri = "mongodb://127.0.0.1:27017/footvision";

  try {
    const conn = await mongoose.connect(primaryUri || localUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`⚠️ Primary MongoDB connection failed (${error.message})`);

    if (primaryUri && primaryUri !== localUri) {
      console.log(`🔄 Attempting fallback to local MongoDB instance (${localUri})...`);
      try {
        const conn = await mongoose.connect(localUri, {
          serverSelectionTimeoutMS: 5000,
        });
        console.log(`✅ Local MongoDB Connected: ${conn.connection.host}`);
        return;
      } catch (localErr) {
        console.error("❌ Fallback local MongoDB connection also failed:", localErr.message);
      }
    }
    process.exit(1);
  }
};

export default connectDB;