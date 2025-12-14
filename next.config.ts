import type { NextConfig } from "next";
import * as path from 'path';

const nextConfig: NextConfig = {
  /* config options here */
 turbopack: {
// Sets the root to the parent directory
    root: path.join(__dirname, '..'),
  },
 
};

export default nextConfig;
