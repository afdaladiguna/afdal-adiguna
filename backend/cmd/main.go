package main

import (
	"log"

	"github.com/afdaladiguna/afdal-adiguna/internal/handlers"
	"github.com/afdaladiguna/afdal-adiguna/internal/routes"
	"github.com/gin-gonic/gin"
)

func main() {
	// Initialize Gin router
	r := gin.Default()

	// Initialize handlers
	h := handlers.NewHandler()

	// Setup routes
	routes.SetupRoutes(r, h)

	// Start server
	log.Println("🚀 Server sasdastarting on http://localhost:8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
