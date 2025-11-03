variable "DOCKERFILE" {
  default = "Dockerfile"
}

# TODO: Multi-platform build for releases.
variable "PLATFORMS" {
  default = ["linux/amd64"]
}

variable "CACHE_MODE" {
  default = "max"
}

variable "CACHE_LOCAL_PATH" {
  default = "/var/lib/buildkit/cache"
}

variable "NODE_VERSION" {
  default = "24"
}

group "default" {
  targets = ["backend", "frontend"]
}

target "frontend" {
  context    = "./frontend"
  dockerfile = DOCKERFILE
  platforms  = PLATFORMS
  cache-from = [
    "type=gha",
  ]
  cache-to = [
    "type=gha,mode=${CACHE_MODE}",
  ]
  args = {
    NODE_VERSION = NODE_VERSION
  }
}

target "backend" {
  dockerfile = DOCKERFILE
  platforms  = PLATFORMS
  # Use local cache for sefl-hosted runners
  cache-from = [
    "type=gha"
  ]
  cache-to = [
    "type=gha,mode=${CACHE_MODE}"
  ]
  context  = "./backend"
}
