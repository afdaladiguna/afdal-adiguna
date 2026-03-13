package handlers

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

// Handler holds all handler dependencies
type Handler struct {
	// Add database connection here when using GORM
	// DB *gorm.DB
}

// NewHandler creates a new handler instance
func NewHandler() *Handler {
	return &Handler{}
}

// HealthResponse represents the health check response
type HealthResponse struct {
	Status    string `json:"status"`
	Timestamp string `json:"timestamp"`
}

// InfoResponse represents the API info response
type InfoResponse struct {
	Name        string `json:"name"`
	Version     string `json:"version"`
	Description string `json:"description"`
	Author      string `json:"author"`
}

// HealthCheck handles GET /api/health
func (h *Handler) HealthCheck(c *gin.Context) {
	response := HealthResponse{
		Status:    "healthy",
		Timestamp: time.Now().UTC().Format(time.RFC3339),
	}
	c.JSON(http.StatusOK, response)
}

// Info handles GET /api/info
func (h *Handler) Info(c *gin.Context) {
	response := InfoResponse{
		Name:        "Afdal Adiguna Portfolio API",
		Version:     "1.0.0",
		Description: "Backend API for portfolio website",
		Author:      "Afdal Adiguna",
	}
	c.JSON(http.StatusOK, response)
}
