/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow server-side Node.js built-ins (fs, path, etc.) in API routes
  serverExternalPackages: ["nodemailer", "node-cron"],
};

export default nextConfig;
