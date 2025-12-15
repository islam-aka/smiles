import React, { useState, useEffect } from "react";
import Button from "../Button/Button";

type TimerType = {
  text: string;
  isDisabled: boolean;
  loading: boolean;
  handleClick: any;
  error: string;
};

export default function Timer({
  text,
  isDisabled,
  loading,
  handleClick,
  error,
}: TimerType) {
  const [timerCount, setTimerCount] = useState(60);
  const timer = () => setTimerCount(timerCount - 1);
  useEffect(() => {
    error.length > 0 && setTimerCount(60);
  }, [error]);

  useEffect(() => {
    const interval = setInterval(timer, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [timerCount]);

  const handleRepeatTimer = () => {
    setTimerCount(60);
    handleClick();
  };

  return (
    <>
      {timerCount > 0 ? (
        <span>
          {text} {timerCount} сек.
        </span>
      ) : (
        error !== "error code" && (
          <Button
            loading={loading}
            text="выслать код повторно"
            handlerClick={handleRepeatTimer}
          />
        )
      )}
    </>
  );
}
