#!/bin/bash
mkdir -p public/images/hero

# Favicon
curl -s "https://placehold.co/100x100/1e40af/ffffff.svg?text=V" > public/favicon.svg

# OG Image
curl -s "https://placehold.co/1200x630/1e40af/ffffff.jpg?text=Vet+Artico" > public/og-image.jpg

# Hero Images
curl -s "https://placehold.co/800x1000/e0f2fe/0369a1.jpg?text=Arctic+Vet" > public/images/hero/arctic.jpg
curl -s "https://placehold.co/800x1000/0f172a/ec4899.jpg?text=Cosmic+Vet" > public/images/hero/cosmic.jpg
curl -s "https://placehold.co/800x1000/fefce8/0d9488.jpg?text=Tropical+Vet" > public/images/hero/tropical.jpg
curl -s "https://placehold.co/800x1000/fffbeb/78350f.jpg?text=Vintage+Vet" > public/images/hero/vintage.jpg

# Team Image
curl -s "https://placehold.co/800x1000/e2e8f0/475569.jpg?text=Veterinary+Team" > public/images/team.jpg
