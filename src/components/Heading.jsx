function Heading(props) {
  const { userName, tittleContent } = props;
  return (
    <h2>
      {tittleContent}
      {userName}
    </h2>
  );
}

export default Heading;
