import React, { useEffect, useState } from 'react';

import Typewriter from '.';

export const MultiWritter = ({ texts, textsClassName }: Props) => {
  const [writers, setWriters] = useState<JSX.Element[]>([]);
  const [textsData, setTextsData] = useState<DelayedText[]>([]);

  useEffect(() => {
    if (textsData.length > 0) return;

    setTextsData(texts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (textsData.length === 0) return;

    setWriters([]);

    const timeouts = textsData.map((data, index) =>
      setTimeout(
        () => {
          const cmp = data.component ? (
            // <div className='type_loading animate__animated animate__fadeIn animate__faster' key={`writter-${index}`}>
            //   {data.component}
            // </div>
            React.cloneElement(data.component, { key: `writter-${index}` })
          ) : (
            <Typewriter textsClassName={textsClassName} key={`writter-${index}`} text={data.text} delay={data.delay} />
          );

          setWriters(prevWriters => [...prevWriters, cmp]);
        },
        //   (data.delay + 500 + (textsData[index - 1]?.delay || 1)) * (index + 1)
        1000 * (index + 1)
      )
    );

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [textsData, textsClassName]);

  return <>{writers}</>;
};

interface DelayedText {
  text: string;
  component?: JSX.Element;
  delay: number;
}

interface Props {
  texts: DelayedText[];
  textsClassName?: string;
}
