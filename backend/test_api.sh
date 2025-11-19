#!/bin/bash

# Odelice API Test Script
# This script tests the main API endpoints

BASE_URL="http://localhost:8000/api"

echo "🧪 Testing Odelice API..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Get Categories
echo -e "${YELLOW}Test 1: Get Categories${NC}"
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/categories")
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | sed '$d')
if [ "$http_code" -eq 200 ]; then
    echo -e "${GREEN}✓ Categories endpoint working${NC}"
else
    echo -e "${RED}✗ Categories endpoint failed (HTTP $http_code)${NC}"
fi
echo ""

# Test 2: Get Products
echo -e "${YELLOW}Test 2: Get Products${NC}"
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/products")
http_code=$(echo "$response" | tail -n1)
if [ "$http_code" -eq 200 ]; then
    echo -e "${GREEN}✓ Products endpoint working${NC}"
else
    echo -e "${RED}✗ Products endpoint failed (HTTP $http_code)${NC}"
fi
echo ""

# Test 3: Get Best Sellers
echo -e "${YELLOW}Test 3: Get Best Sellers${NC}"
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/products/best-sellers")
http_code=$(echo "$response" | tail -n1)
if [ "$http_code" -eq 200 ]; then
    echo -e "${GREEN}✓ Best Sellers endpoint working${NC}"
else
    echo -e "${RED}✗ Best Sellers endpoint failed (HTTP $http_code)${NC}"
fi
echo ""

# Test 4: Get Testimonials
echo -e "${YELLOW}Test 4: Get Testimonials${NC}"
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/testimonials")
http_code=$(echo "$response" | tail -n1)
if [ "$http_code" -eq 200 ]; then
    echo -e "${GREEN}✓ Testimonials endpoint working${NC}"
else
    echo -e "${RED}✗ Testimonials endpoint failed (HTTP $http_code)${NC}"
fi
echo ""

# Test 5: Get Settings
echo -e "${YELLOW}Test 5: Get Settings${NC}"
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/settings")
http_code=$(echo "$response" | tail -n1)
if [ "$http_code" -eq 200 ]; then
    echo -e "${GREEN}✓ Settings endpoint working${NC}"
else
    echo -e "${RED}✗ Settings endpoint failed (HTTP $http_code)${NC}"
fi
echo ""

# Test 6: Login
echo -e "${YELLOW}Test 6: Login${NC}"
response=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL/login" \
    -H "Content-Type: application/json" \
    -d '{"email":"admin@odelice.com","password":"password"}')
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | sed '$d')
if [ "$http_code" -eq 200 ]; then
    TOKEN=$(echo "$body" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
    echo -e "${GREEN}✓ Login successful${NC}"
    echo "Token: ${TOKEN:0:20}..."
else
    echo -e "${RED}✗ Login failed (HTTP $http_code)${NC}"
    echo "Response: $body"
fi
echo ""

echo -e "${GREEN}✅ API Tests Complete!${NC}"
echo ""
echo "To test authenticated endpoints, use the token from the login test."
echo "Example: curl -H \"Authorization: Bearer YOUR_TOKEN\" $BASE_URL/me"



