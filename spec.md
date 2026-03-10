# Rental VCD Bubak - Specification

## Overview
A public-facing VCD rental and purchase application in Indonesian language, accessible without authentication. The application provides a catalog of VCD movies with rental and purchase options, plus a cashier (POS) interface for transactions.

## Core Features

### Public Catalog
- Display 50 VCD items with cover images
- Categories: Action, Drama, Komedi, Horor, Keluarga, and others
- Each VCD shows: title, description, availability status, rental price, purchase price
- VCD detail pages with 10-second demo video previews using sample video assets

### Cashier (POS) Interface
- Elegant, realistic cashier design with dark/light neutral theme
- Two transaction flows:
  - Rental: select VCD → rent → return → calculate total
  - Purchase: direct buy
- Payment methods: Cash and E-wallet (simulation, offline)
- Automatic receipt generation on screen with printable view
- Due date tracking for rentals

### Homepage
- Explanation of rental concept
- Instructions on how to rent or buy VCDs

## Backend Data Storage
- VCD catalog with titles, descriptions, categories, prices, and availability status
- Rental transactions with due dates and return status
- Transaction history for receipt generation
- Inventory management for availability tracking

## Backend Operations
- Update VCD availability when rented or purchased
- Calculate rental periods and due dates
- Process returns and update availability
- Generate transaction records for receipts
- Track rental status (dipinjam/tersedia)

## Technical Requirements
- Public subdomain: bubak_rental
- All content in Indonesian language
- No authentication required
- Responsive design for cashier interface
