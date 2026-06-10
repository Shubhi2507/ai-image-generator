from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import requests
import os
import base64

load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Prompt(BaseModel):
    prompt: str

@app.get("/")
def home():
    return {"message": "Backend Running"}

@app.post("/generate")
def generate_image(data: Prompt):
    image_url = f"https://picsum.photos/512?random={abs(hash(data.prompt))}"

    return {
        "image_url": image_url,
        "prompt": data.prompt
    }