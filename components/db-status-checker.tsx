"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2, Database, Loader2 } from "lucide-react";

export function DbStatusChecker() {
  const [status, setStatus] = useState<"checking" | "connected" | "error">(
    "checking"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [queryResult, setQueryResult] = useState<any>(null);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    setStatus("checking");
    try {
      const response = await fetch("/api/db-status");
      const data = await response.json();

      if (data.connected) {
        setStatus("connected");
        setQueryResult(data.queryResult || null);
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Could not connect to database");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Failed to check database status");
    }
  };

  const initializeDatabase = async () => {
    setIsInitializing(true);
    try {
      const response = await fetch("/api/db-status", {
        method: "POST",
      });
      const data = await response.json();

      if (data.success) {
        setStatus("connected");
        setErrorMessage(null);
        // Reload the page to show the new data
        window.location.reload();
      } else {
        setErrorMessage(
          "Failed to initialize database: " + (data.error || "Unknown error")
        );
      }
    } catch (error) {
      setErrorMessage("Failed to initialize database");
    } finally {
      setIsInitializing(false);
    }
  };

  if (status === "checking") {
    return (
      <Alert className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <Loader2 className="h-4 w-4 animate-spin text-blue-500 dark:text-white" />
        <AlertTitle className="dark:text-white">
          Checking database connection...
        </AlertTitle>
        <AlertDescription className="dark:text-white">
          Please wait while we verify your database connection.
        </AlertDescription>
      </Alert>
    );
  }

  if (status === "error") {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4 dark:text-white" />
        <AlertTitle className="dark:text-white">
          Database Connection Error
        </AlertTitle>
        <AlertDescription className="space-y-4 dark:text-white">
          <p>
            {errorMessage ||
              "Could not connect to your database. Please check your connection settings."}
          </p>
          <div className="flex gap-4 dark:text-white">
            <Button onClick={checkConnection} variant="outline" size="sm">
              Retry Connection
            </Button>
            <Button
              onClick={initializeDatabase}
              disabled={isInitializing}
              size="sm"
            >
              {isInitializing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin dark:text-white" />
                  Initializing...
                </>
              ) : (
                <>
                  <Database className="mr-2 h-4 w-4 dark:text-white" />
                  Initialize with Sample Data
                </>
              )}
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
      <CheckCircle2 className="h-4 w-4 text-green-500 dark:text-white" />
      <AlertTitle className="dark:text-white">Database Connected</AlertTitle>
      <AlertDescription>
        <div className="space-y-2 dark:text-white">
          <p>Your database is connected and ready to use.</p>
          {queryResult && queryResult.length === 0 && (
            <div className="text-amber-600 dark:text-amber-400 text-sm">
              No projects found in database. Click "Add New Project" to create
              your first project.
            </div>
          )}
        </div>
      </AlertDescription>
    </Alert>
  );
}
