const Button = ({ text, onClick }) => {
    return (
      <div className='button'>
        <button className="button-text" onClick={onClick}>
          <span>{text}</span>
        </button>
      </div>
    );
  };
  
  export default Button;  