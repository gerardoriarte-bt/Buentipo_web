import { useEffect, useState } from 'react';

export const useWritter = (text: string, delay: number) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let index = 0;

    // const char = `${text[index]}`;

    // console.log({ char, isCodeLine });

    const intervalId = setInterval(() => {
      const current = `${text[index]}`;
      // const isCodeLine = `${current}`.includes('>');
      // const waitTime = isCodeLine ? 500 : 0;

      // wait(waitTime).then(() => {
      // });

      setDisplayText(prevText => prevText + current);
      index++;
      if (index === text.length) clearInterval(intervalId);

      // console.log(current);
    }, delay);

    return () => {
      clearInterval(intervalId);
    };
  }, [text, delay]);

  return displayText;
};

export default useWritter;
