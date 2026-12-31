import "dotenv/config";
import app from "./app";
import connectDatabase from "./config/database";

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`SmartMart server running on port ${PORT}`);
      console.log(`URL: http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();