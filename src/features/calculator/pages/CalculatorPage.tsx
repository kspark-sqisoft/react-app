import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useCalculatorStore } from "@/store/calculatorStore";

const CalculatorPage = () => {
  const count = useCalculatorStore((s) => s.count);
  const increment = useCalculatorStore((s) => s.increment);
  const decrement = useCalculatorStore((s) => s.decrement);
  const reset = useCalculatorStore((s) => s.reset);

  useEffect(() => {
    reset();
  }, [reset]);

  return (
    <Card className="w-full max-w-xs mx-auto">
      <CardHeader>
        <h3 className="text-lg font-semibold text-center">계산기</h3>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <span className="text-4xl font-bold tabular-nums">{count}</span>
        <div className="flex gap-3">
          <Button size="lg" onClick={decrement} aria-label="빼기">
            −
          </Button>
          <Button size="lg" onClick={increment} aria-label="더하기">
            +
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CalculatorPage;
