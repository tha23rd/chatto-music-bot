# Debian-based (glibc) on purpose: the voice plane will add @livekit/rtc-node,
# whose native FFI binary does not target musl. Do not switch to alpine.
FROM oven/bun:1-slim

# ffmpeg decodes every audio input the voice plane plays.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# yt-dlp sources queue tracks. The standalone binary needs no Python; pinned
# to a release because YouTube breakage is fixed by *upgrading*, deliberately.
ADD --chmod=755 https://github.com/yt-dlp/yt-dlp/releases/download/2026.07.04/yt-dlp_linux /usr/local/bin/yt-dlp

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
