"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Database, Loader2 } from "lucide-react";

export function SeedDatabaseButton() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSeed = async () => {
    if (isSeeding) return;

    setIsSeeding(true);
    setMessage("Seeding database...");

    try {
      const response = await fetch("/api/seed", {
        method: "POST",
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Success! Reloading page...");
        // Reload the page after a short delay to show the new data
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setMessage(`Error: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      setMessage(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={handleSeed}
        disabled={isSeeding}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
        size="lg"
      >
        {isSeeding ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Seeding Database...
          </>
        ) : (
          <>
            <Database className="mr-2 h-4 w-4" />
            Populate Dashboard with Portfolio Data
          </>
        )}
      </Button>

      {message && (
        <div className="p-4 border rounded bg-gray-50 dark:bg-gray-800 text-center">
          {message}
        </div>
      )}
    </div>
  );
}
