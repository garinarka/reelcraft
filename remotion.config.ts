import { Config } from '@remotion/cli/config';
import { webpackOverride } from './scripts/lib/webpack-override.js';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.overrideWebpackConfig(webpackOverride);
