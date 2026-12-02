import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_PHOTOS } from '../data/shopData';
import {
  filterGalleryPhotos,
  getNextGalleryIndex,
  getPrevGalleryIndex,
} from './gallery';

test('filterGalleryPhotos returns all photos when All is selected', () => {
  const result = filterGalleryPhotos(GALLERY_PHOTOS, 'All');
  assert.equal(result.length, GALLERY_PHOTOS.length);
});

test('filterGalleryPhotos filters by category cleanly', () => {
  const studio = filterGalleryPhotos(GALLERY_PHOTOS, 'Studio Cuts');
  assert.ok(studio.length > 0);
  assert.ok(studio.every((p) => p.category === 'Studio Cuts'));

  const mobile = filterGalleryPhotos(GALLERY_PHOTOS, 'Mobile Sessions');
  assert.ok(mobile.length > 0);
  assert.ok(mobile.every((p) => p.category === 'Mobile Sessions'));
});

test('getNextGalleryIndex and getPrevGalleryIndex wrap around circularly', () => {
  assert.equal(getNextGalleryIndex(4, 5), 0);
  assert.equal(getNextGalleryIndex(1, 5), 2);
  assert.equal(getPrevGalleryIndex(0, 5), 4);
  assert.equal(getPrevGalleryIndex(3, 5), 2);
  assert.equal(getNextGalleryIndex(0, 0), -1);
  assert.equal(getPrevGalleryIndex(0, 0), -1);
});
