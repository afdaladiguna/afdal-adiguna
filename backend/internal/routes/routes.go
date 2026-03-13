package routes

import (
	"github.com/afdaladiguna/afdal-adiguna/internal/handlers"
	"github.com/gin-gonic/gin"
)

// SetupRoutes configures all API routes
func SetupRoutes(r *gin.Engine, h *handlers.Handler) {
	// API group
	api := r.Group("/api")
	{
		// Health check
		api.GET("/health", h.HealthCheck)

		// API info
		api.GET("/info", h.Info)

		// Future endpoints (prepared for GORM integration)
		// api.GET("/projects", h.GetProjects)
		// api.GET("/experience", h.GetExperience)
	}
}
