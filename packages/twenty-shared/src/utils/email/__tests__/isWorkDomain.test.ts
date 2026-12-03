import { isWorkDomain } from '@/utils/email/isWorkDomain';
import { isWorkEmail } from '@/utils/email/isWorkEmail';

describe('isWorkDomain letter case', () => {
  it('TD-1: work email check returns false for a personal address with a capitalized domain', () => {
    expect(isWorkEmail('user@GMAIL.com')).toBe(false);
    expect(isWorkEmail('User@Gmail.Com')).toBe(false);
  });

  it('TD-2: work domain check returns false for personal provider domains in any letter case', () => {
    expect(isWorkDomain('GMAIL.com')).toBe(false);
    expect(isWorkDomain('Gmail.Com')).toBe(false);
    expect(isWorkDomain('YAHOO.COM')).toBe(false);
  });

  it('TD-3: company domains with capitals stay work domains', () => {
    expect(isWorkDomain('Company.com')).toBe(true);
    expect(isWorkEmail('user@Company.com')).toBe(true);
  });

  it('TD-4: empty and malformed addresses keep returning false', () => {
    expect(isWorkEmail('')).toBe(false);
    expect(isWorkEmail('user@')).toBe(false);
    expect(isWorkEmail('invalid-email')).toBe(false);
    expect(isWorkEmail('USER@')).toBe(false);
  });

  it('TD-5: look-alike company domain in capitals stays a work email', () => {
    expect(isWorkEmail('user@NOTGMAIL.COM')).toBe(true);
  });
});
