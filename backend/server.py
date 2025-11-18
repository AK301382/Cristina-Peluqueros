from fastapi import FastAPI, APIRouter, HTTPException, status
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from contextlib import asynccontextmanager


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection with optimized settings
mongo_url = os.environ['MONGO_URL']
db_client = None
db = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifespan"""
    global db_client, db
    
    # Startup: Initialize MongoDB connection with connection pooling
    try:
        db_client = AsyncIOMotorClient(
            mongo_url,
            maxPoolSize=50,
            minPoolSize=10,
            maxIdleTimeMS=45000,
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=10000
        )
        db = db_client[os.environ['DB_NAME']]
        
        # Create indexes for better query performance
        await db.status_checks.create_index("id", unique=True)
        await db.status_checks.create_index("timestamp")
        await db.status_checks.create_index("client_name")
        
        # Contact messages indexes
        await db.contact_messages.create_index("id", unique=True)
        await db.contact_messages.create_index("timestamp")
        await db.contact_messages.create_index("email")
        
        logger.info("✅ Database connected successfully with optimized settings")
    except Exception as e:
        logger.error(f"❌ Database connection error: {e}")
        raise
    
    yield
    
    # Shutdown: Close MongoDB connection
    if db_client:
        db_client.close()
        logger.info("Database connection closed")


# Create the main app with lifespan management
app = FastAPI(
    title="Salon API",
    description="Optimized API for Cristina Peluqueros",
    version="2.0.0",
    lifespan=lifespan
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Optimized Models with validation
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str = Field(..., min_length=1, max_length=100)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str = Field(..., min_length=1, max_length=100, description="Client name")


class StatusCheckResponse(BaseModel):
    success: bool
    data: StatusCheck
    message: str = "Status check created successfully"


class StatusCheckListResponse(BaseModel):
    success: bool
    data: List[StatusCheck]
    count: int
    message: str = "Status checks retrieved successfully"

# Contact Form Models
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(..., min_length=1, max_length=100)
    email: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=1, max_length=1000)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100, description="Contact name")
    email: str = Field(..., min_length=1, max_length=200, description="Contact email")
    message: str = Field(..., min_length=1, max_length=1000, description="Contact message")


class ContactMessageResponse(BaseModel):
    success: bool
    data: ContactMessage
    message: str = "Contact message received successfully"

# Health check endpoint
@app.get("/health", tags=["Health"])
async def health_check():
    """Check API and database health"""
    try:
        if db_client:
            await db_client.admin.command('ping')
            db_status = "connected"
        else:
            db_status = "disconnected"
        
        return {
            "status": "healthy",
            "database": db_status,
            "version": "2.0.0"
        }
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={"status": "unhealthy", "error": str(e)}
        )


# Optimized routes with better error handling
@api_router.get("/", tags=["Root"])
async def root():
    """API root endpoint"""
    return {
        "message": "Cristina Peluqueros API",
        "version": "2.0.0",
        "status": "active"
    }


@api_router.post(
    "/status",
    response_model=StatusCheckResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Status"]
)
async def create_status_check(input_data: StatusCheckCreate):
    """Create a new status check with optimized database operation"""
    try:
        # Validate input
        if not input_data.client_name.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Client name cannot be empty"
            )
        
        status_obj = StatusCheck(client_name=input_data.client_name.strip())
        
        # Convert to dict and serialize datetime
        doc = status_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        # Insert with write concern for better performance
        await db.status_checks.insert_one(doc)
        
        logger.info(f"Status check created for: {status_obj.client_name}")
        
        return StatusCheckResponse(
            success=True,
            data=status_obj,
            message="Status check created successfully"
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating status check: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create status check: {str(e)}"
        )


@api_router.get(
    "/status",
    response_model=StatusCheckListResponse,
    tags=["Status"]
)
async def get_status_checks(
    limit: int = 1000,
    skip: int = 0,
    client_name: Optional[str] = None
):
    """Get status checks with pagination and filtering"""
    try:
        # Build query filter
        query_filter = {}
        if client_name:
            query_filter['client_name'] = {"$regex": client_name, "$options": "i"}
        
        # Get total count for pagination
        total_count = await db.status_checks.count_documents(query_filter)
        
        # Fetch documents with projection (exclude _id)
        cursor = db.status_checks.find(
            query_filter,
            {"_id": 0}
        ).sort("timestamp", -1).skip(skip).limit(limit)
        
        status_checks = await cursor.to_list(length=limit)
        
        # Convert ISO string timestamps back to datetime objects
        for check in status_checks:
            if isinstance(check.get('timestamp'), str):
                check['timestamp'] = datetime.fromisoformat(check['timestamp'])
        
        logger.info(f"Retrieved {len(status_checks)} status checks")
        
        return StatusCheckListResponse(
            success=True,
            data=status_checks,
            count=total_count,
            message=f"Retrieved {len(status_checks)} status checks"
        )
    
    except Exception as e:
        logger.error(f"Error retrieving status checks: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve status checks: {str(e)}"
        )


@api_router.delete("/status/{status_id}", tags=["Status"])
async def delete_status_check(status_id: str):
    """Delete a status check by ID"""
    try:
        result = await db.status_checks.delete_one({"id": status_id})
        
        if result.deleted_count == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Status check with id {status_id} not found"
            )
        
        logger.info(f"Status check deleted: {status_id}")
        
        return {
            "success": True,
            "message": "Status check deleted successfully",
            "id": status_id
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting status check: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete status check: {str(e)}"
        )


@api_router.post(
    "/contact",
    response_model=ContactMessageResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Contact"]
)
async def create_contact_message(input_data: ContactMessageCreate):
    """Create a new contact message with optimized database operation"""
    try:
        # Validate input
        if not input_data.name.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Name cannot be empty"
            )
        
        if not input_data.email.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email cannot be empty"
            )
        
        if not input_data.message.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Message cannot be empty"
            )
        
        contact_obj = ContactMessage(
            name=input_data.name.strip(),
            email=input_data.email.strip(),
            message=input_data.message.strip()
        )
        
        # Convert to dict and serialize datetime
        doc = contact_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        # Insert into database
        await db.contact_messages.insert_one(doc)
        
        logger.info(f"Contact message received from: {contact_obj.name} ({contact_obj.email})")
        
        return ContactMessageResponse(
            success=True,
            data=contact_obj,
            message="Contact message received successfully"
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating contact message: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save contact message: {str(e)}"
        )


# Include the router in the main app
app.include_router(api_router)

# CORS middleware with optimized settings
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    max_age=3600,  # Cache preflight requests for 1 hour
)

# Configure optimized logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)


# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    logger.error(f"Global exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "An internal server error occurred",
            "detail": str(exc) if os.getenv("DEBUG") else "Internal server error"
        }
    )
