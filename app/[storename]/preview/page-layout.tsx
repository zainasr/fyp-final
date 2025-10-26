"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  PreviewThemeProvider,
  usePreviewTheme,
} from "../../../context/PreviewThemeProvider";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Theme4Navbar from "../../../components/theme4/sections/shared/Navbar";
import Theme4Footer from "../../../components/theme4/sections/shared/Footer";

// Function to detect if we're on a subdomain
function isSubdomain(): boolean {
  if (typeof window === "undefined") return false;
  const hostname = window.location.hostname;
  const cleanHostname = hostname.replace(/^www\./, "");

  // Check if it's the main domain
  if (
    cleanHostname === "livewebify.app" ||
    cleanHostname === "localhost:3000" ||
    cleanHostname === "localhost"
  ) {
    return false;
  }

  // Check if it has subdomain structure
  const parts = cleanHostname.split(".");
  return parts.length >= 3;
}

function PreviewLayoutContent({ children }: { children: React.ReactNode }) {
  const { theme, loading, error } = usePreviewTheme();
  const params = useParams();
  const storeName = params.storename as string;

  // Set basePath based on whether we're on a subdomain or not
  const basePath = isSubdomain() ? "" : `/${storeName}/preview`;

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9fa",
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: "#6b7280",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              border: "4px solid #e5e7eb",
              borderTop: "4px solid #667eea",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              margin: "0 auto 1rem",
            }}
          ></div>
          Loading store theme...
        </div>
        <style jsx>{`
          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9fa",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "2rem",
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h1
            style={{ fontSize: "2rem", marginBottom: "1rem", color: "#dc3545" }}
          >
            Error
          </h1>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>{error}</p>
          <a
            href="/create-store"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#007bff",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: "600",
            }}
          >
            Create Theme
          </a>
        </div>
      </div>
    );
  }

  // Additional safety check for Theme4 - ensure all nested properties exist
  const isTheme4 = theme && "navbar" in theme && "visuals" in theme;
  const hasRequiredTheme4Props = isTheme4 && 
    (theme as any)?.visuals?.colors?.background?.alt &&
    (theme as any)?.visuals?.typography?.fonts?.body &&
    (theme as any)?.visuals?.effects?.transitions?.normal &&
    (theme as any)?.pages?.home &&
    (theme as any)?.pages?.about &&
    (theme as any)?.pages?.shop &&
    (theme as any)?.pages?.cart &&
    (theme as any)?.pages?.categories &&
    (theme as any)?.components &&
    (theme as any)?.content &&
    (theme as any)?.layout;

  // If it's Theme4 but missing required props, show error
  if (isTheme4 && !hasRequiredTheme4Props) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9fa",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "2rem",
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h1
            style={{ fontSize: "2rem", marginBottom: "1rem", color: "#dc3545" }}
          >
            Theme Loading Error
          </h1>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>
            The theme configuration is incomplete. Please regenerate the theme or contact support.
          </p>
          <a
            href="/create-store"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#007bff",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: "600",
            }}
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Conditional rendering based on theme type */}
      {isTheme4 ? (
        <>
          <Theme4Navbar storeName={storeName} />
          <main style={{ minHeight: "100vh" }}>{children}</main>
          <Theme4Footer storeName={storeName} />
        </>
      ) : (
        <>
          <Navbar
            styles={(theme as any)?.navbar}
            basePath={basePath}
            theme={theme}
          />
          <main style={{ minHeight: "calc(100vh - 80px)" }}>{children}</main>
          <Footer
            styles={(theme as any)?.footer}
            basePath={basePath}
            theme={theme}
          />
        </>
      )}
    </div>
  );
}

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PreviewThemeProvider>
      <PreviewLayoutContent>{children}</PreviewLayoutContent>
    </PreviewThemeProvider>
  );
}
