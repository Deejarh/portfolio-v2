const colorMode = useColorMode();

 export const useDark = computed(() => {
    return colorMode.preference === "dark";
  });
