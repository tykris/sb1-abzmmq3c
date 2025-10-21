# Bolt Configuration

This directory contains configuration files for the Bolt.new platform.

## Files

### `config.json`
Main configuration file that defines:
- Project template and metadata
- Framework and build tool information
- Feature flags (Supabase, auth, database, etc.)
- Dependencies and scripts
- Environment variables required
- All 18 pages and routes
- Design system specifications

### `prompt`
Project description and documentation that includes:
- Feature overview
- Tech stack details
- Design philosophy
- Architecture patterns
- Key components and pages
- Environment setup

## Purpose

These files help Bolt.new:
1. Understand the project structure and requirements
2. Provide context-aware assistance
3. Configure development environment
4. Enable proper code generation and suggestions
5. Maintain consistency across the platform

## Updating

When adding new features or dependencies, update:
- `config.json` - Add to dependencies, features, or pages arrays
- `prompt` - Document new features and architectural decisions

## Note

These files are specific to the Bolt.new platform and do not affect the actual application build or runtime.
