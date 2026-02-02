# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Paydown is a financial web application built with React 19, TypeScript, and Vite.

## Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Type-check with TypeScript then build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Architecture

This is a single-page React application using Vite as the build tool.

**Entry flow:** `index.html` → `src/main.tsx` → `src/App.tsx`

**Key configuration:**
- TypeScript strict mode enabled with additional strict lint rules (no unused locals/parameters)
- ESLint 9 flat config with React Hooks and TypeScript plugins
- React StrictMode enabled in development
