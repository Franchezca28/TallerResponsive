import { useWindowDimensions } from "react-native";

export function useLayout() {
  const { width } = useWindowDimensions();
  const isCompact = width < 600;
  return { isCompact };
}
