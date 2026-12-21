// What each concept is for and how it is likely to do on each channel. Kept apart from the drawing code.
// The channel fit is an expectation from the rules in docs/channels.md, not a measurement: no public source measures
// these layouts one by one. `evidence` says how strong the backing is (A: platform or large benchmark data on this
// format, B: named format in practitioner libraries with a stated reason, C: reasoning from the channel rules only).

export const CHANNELS = ['instagram', 'stories', 'facebook', 'linkedin', 'tiktok', 'pinterest'] as const
export type Channel = (typeof CHANNELS)[number]
export const CHANNEL_NAMES: Record<Channel, string> = {
  instagram: 'Instagram feed', stories: 'Stories and Reels (9:16)', facebook: 'Facebook feed',
  linkedin: 'LinkedIn', tiktok: 'TikTok photo posts', pinterest: 'Pinterest',
}
export type Fit = 'strong' | 'good' | 'weak'

export interface Meta {
  /** What it is and when to use it, in one or two plain sentences. */
  description: string
  /** Expected fit per channel. */
  channels: Record<Channel, Fit>
  /** One sentence: why it fits where it is strong, and where it is weak. */
  why: string
  evidence: 'A' | 'B' | 'C'
  /** Source URLs for A and B. */
  sources?: string[]
}

import { META_DATA } from './meta-data'
export const META: Record<string, Meta> = META_DATA
