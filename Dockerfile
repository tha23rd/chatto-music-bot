# Debian-based (glibc) on purpose: the voice plane will add @livekit/rtc-node,
# whose native FFI binary does not target musl. Do not switch to alpine.
FROM oven/bun:1-slim

# ffmpeg decodes every audio input the voice plane plays.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ffmpeg \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Dependency layer. The vendored @chatto/api-types is a file: dependency, so it
# must be present before `bun install`.
COPY package.json bun.lock ./
COPY vendor ./vendor
RUN bun install --frozen-lockfile --production

COPY src ./src

# Runtime state (realtime resume cursor) lives on a volume so restarts resume
# instead of replaying from a compacted reset.
ENV MUSIC_BOT_DATA_DIR=/data
RUN mkdir -p /data && chown bun:bun /data
VOLUME /data

USER bun

# The bot is a singleton — run exactly one container. See AGENTS.md.
CMD ["bun", "run", "src/index.ts"]
