import { Config } from '@remotion/cli/config';
import { getSafeDefaultConcurrency } from './scripts/lib/render-profile.js';
import { webpackOverride } from './scripts/lib/webpack-override.js';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(90);
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setConcurrency(getSafeDefaultConcurrency());
Config.overrideWebpackConfig(webpackOverride);
