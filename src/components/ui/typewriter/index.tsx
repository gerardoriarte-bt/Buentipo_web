import { useWritter } from '@/hooks';

import './index.css';

const Typewriter = ({ text, delay = 100, textsClassName }: Props) => {
  const displayText = useWritter(text, delay);

  return (
    // <div className='typewriter animate__animated animate__fadeIn animate__fast'>
    <div className={`typewriter`}>
      {displayText.split('\n').map((line, i) => (
        <p className={`${textsClassName}`} key={`line-${i}`}>
          {line}
        </p>
      ))}
    </div>
  );
};

interface Props {
  text: string;
  delay?: number;
  textsClassName?: string;
}

export default Typewriter;
