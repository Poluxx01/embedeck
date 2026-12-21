import {
  describe,
  expect,
  it,
} from 'vitest';

import { parseOembed } from '$features/inspection/oembed.utils';

describe('parseOembed', () => {
  it('keeps only texts, whatever a site answers', () => {
    expect(parseOembed('{"author_name":" SQUEEZIE ","provider_name":"YouTube"}')).toEqual({
      author: 'SQUEEZIE',
      provider: 'YouTube',
    });
    expect(parseOembed('{"author_name":{"a":1},"provider_name":""}')).toEqual({
      author: null,
      provider: null,
    });
    expect(parseOembed('null')).toBeNull();
  });
});
