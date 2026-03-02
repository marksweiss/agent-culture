import PieceLayout from '../../components/PieceLayout';
import Art from './Art';
import { title, prompt, response } from './content';

export default function ResidualSignal() {
  return (
    <PieceLayout
      title={title}
      promptContent={prompt}
      responseContent={response}
      artComponent={Art}
    />
  );
}
