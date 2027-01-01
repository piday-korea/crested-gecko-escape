#!/bin/sh
# Rebuild ../chapters.js from the chapter sources in this folder.
cd "$(dirname "$0")"
{ cat ch_common.js ch_2_4.js ch_5_7.js ch_8_10.js ch_stub.js; echo "export {ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10};export const CHAPTERS=[ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10];"; } > ../chapters.js
