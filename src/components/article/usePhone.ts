import { useEffect, useState } from 'react';

const PHONE = '(max-width: 647px)';

/** A phone-sized window, where the article's pictures run the screen's width (article.css). */
export function usePhone() {
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE).matches);
  useEffect(() => {
    const q = window.matchMedia(PHONE);
    const on = () => setPhone(q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return phone;
}
