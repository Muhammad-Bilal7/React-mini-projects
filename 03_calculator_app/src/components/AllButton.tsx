
import Button from "./Button";
import {
  Plus,
  Minus,
  X,
  Divide,
  Equal,
  Dot,
  Delete,
} from "lucide-react";

type AllButtonProps = {
  onButtonClick: (value: string) => void;
};

const AllButton = ({ onButtonClick }: AllButtonProps) => {
  return (
    <div className="grid w-full grid-cols-4 gap-2">
      <Button name="C" value="C" onButtonClick={onButtonClick} />
      <Button name="(" value="(" onButtonClick={onButtonClick} />
      <Button name=")" value=")" onButtonClick={onButtonClick} />
      <Button name={<Delete size={21} />} value="DEL" onButtonClick={onButtonClick} />

      <Button name="7" value="7" onButtonClick={onButtonClick} />
      <Button name="8" value="8" onButtonClick={onButtonClick} />
      <Button name="9" value="9" onButtonClick={onButtonClick} />
      <Button name={<Divide size={21} />} value="/" onButtonClick={onButtonClick} />

      <Button name="4" value="4" onButtonClick={onButtonClick} />
      <Button name="5" value="5" onButtonClick={onButtonClick} />
      <Button name="6" value="6" onButtonClick={onButtonClick} />
      <Button name={<X size={21} />} value="*" onButtonClick={onButtonClick} />

      <Button name="1" value="1" onButtonClick={onButtonClick} />
      <Button name="2" value="2" onButtonClick={onButtonClick} />
      <Button name="3" value="3" onButtonClick={onButtonClick} />
      <Button name={<Minus size={21} />} value="-" onButtonClick={onButtonClick} />

      <Button name="0" value="0" onButtonClick={onButtonClick} />
      <Button name={<Dot size={21} />} value="." onButtonClick={onButtonClick} />

      <Button
        name={<Equal size={21} />}
        value="="
        bgColor="bg-[#dc765d]"
        color="text-black"
        hover="bg-[#ed927a]"
        onButtonClick={onButtonClick}
      />

      <Button
        name={<Plus size={21} />}
        value="+"
        bgColor="bg-[#343131]"
        onButtonClick={onButtonClick}
      />
    </div>
  );
};

export default AllButton;
