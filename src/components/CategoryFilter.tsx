import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selected === "" ? "default" : "outline"}
        size="sm"
        onClick={() => onSelect("")}
        className={cn(
          "transition-all",
          selected === "" && "shadow-md"
        )}
      >
        All
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={selected === category ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(category)}
          className={cn(
            "transition-all",
            selected === category && "shadow-md"
          )}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}
