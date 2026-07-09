import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.config import settings

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

db_url = settings.database_url
engine = None

# Attempt to connect to PostgreSQL if configured, otherwise fall back to SQLite
try:
    if db_url.startswith("postgresql"):
        logger.info("Attempting to connect to PostgreSQL database...")
        # Add connection timeouts to fail fast
        engine = create_engine(db_url, pool_pre_ping=True, connect_args={"connect_timeout": 5})
        # Test the connection immediately
        with engine.connect() as conn:
            logger.info("Successfully connected to PostgreSQL database.")
    else:
        logger.info("Configured for SQLite database.")
        engine = create_engine(db_url, connect_args={"check_same_thread": False})
except Exception as e:
    logger.error(f"Failed to connect to configured database: {e}. Falling back to SQLite locally.")
    fallback_url = "sqlite:///./parallel_universe.db"
    engine = create_engine(fallback_url, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
