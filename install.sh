#!/usr/bin/env bash
# Installs sandbox scripts to /usr/local/bin and /usr/local/bw

DIR_BIN="/usr/local/bin"
DIR_BW="/usr/local/bw"

# Files for use with various sandbox scripts
cp ./default.bpf \
   ./fonts.conf \
   ./mpv.bpf \
   ./umatrix.firefox.xpi \
   ./user.js \
   "$DIR_BW"

# Scripts for general uses
cp ./b-general "$DIR_BIN/b-general"
cp ./b-net     "$DIR_BIN/b-net"
cp ./b-x       "$DIR_BIN/b-x"

# Scripts for specific programs
cp ./b-emacs      "$DIR_BIN/emacs"
cp ./b-cmus       "$DIR_BIN/cmus"
cp ./b-links      "$DIR_BIN/links"
cp ./b-links-o    "$DIR_BIN/links-o"
cp ./b-neomutt    "$DIR_BIN/neomutt"
cp ./b-neomutt-o  "$DIR_BIN/neomutt-o"
cp ./b-newsboat   "$DIR_BIN/newsboat"
cp ./b-newsboat-o "$DIR_BIN/newsboat-o"
cp ./b-newsboat-d "$DIR_BIN/newsboat-d"
cp ./b-icecat     "$DIR_BIN/icecat"
cp ./b-icecat-h   "$DIR_BIN/icecat-h"
cp ./b-firefox    "$DIR_BIN/firefox-esr"
cp ./b-firefox-h  "$DIR_BIN/firefox-esr-h"
cp ./b-zathura    "$DIR_BIN/zathura"
cp ./b-mpv        "$DIR_BIN/mpv"
cp ./b-mpv-a      "$DIR_BIN/mpv-a"
cp ./b-mpv-v      "$DIR_BIN/mpv-v"
cp ./b-ffmpeg     "$DIR_BIN/ffmpeg"
cp ./b-ffmpeg-h   "$DIR_BIN/ffmpeg-h"
cp ./b-yt-dlp     "$DIR_BIN/yt-dlp"

# Create various symlinks
ln -s "$DIR_BIN/firefox-esr" "$DIR_BIN/firefox"
