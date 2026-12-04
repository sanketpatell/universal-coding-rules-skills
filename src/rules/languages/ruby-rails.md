---
id: lang-ruby-rails
title: Ruby on Rails Guardrails
description: Rails conventions covering strong parameters, N+1 query prevention, indexed lookups, thin controllers, and test and lint gates.
scope: language
language: ruby-rails
globs: ["**/*.rb", "**/*.erb"]
alwaysApply: false
---

# Ruby on Rails Guardrails

## Security
- Use strong parameters for all mass assignment: `params.require(:user).permit(:name, :email)`. Never pass raw `params` to `create` or `update`.
- Never interpolate user input into SQL. Use hash conditions (`where(email: value)`) or `?` placeholders.
- Keep ERB auto-escaping on. Avoid `html_safe` and `raw` on user-supplied content.
- Keep CSRF protection enabled for state-changing requests; skip it only with a documented reason.

## Data Access
- Eager load associations you iterate over: `Post.includes(:author)`. Catch N+1 queries with `strict_loading` or the bullet gem in development.
- Add a database index for every foreign key and every column used in `where`, `order`, or a lookup. Enforce uniqueness with a unique index plus a model validation.
- Use `find_each` or `in_batches` for large tables instead of loading everything into memory.
- Wrap multi-step writes in `transaction do ... end`.

## Structure
- Keep controllers thin: read params, call one service or model method, then render or redirect.
- Put business logic in service objects (`app/services/`) or model methods, never in views or helpers.
- Keep queries out of views. Pass prepared data from the controller.

## Verification
- Run `bin/rails test` (or `bundle exec rspec`) and `bundle exec rubocop` before claiming completion.
