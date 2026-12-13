const Words: React.FC<{ words: string }> = ({ words }) => {
  return <div className="typeboard__text typeboard__ghost">{words}</div>
}
export default Words
