const serviceOptions = {
  laundry: {
    frequency: ["Daily", "Weekly", "Monthly"],
    size: ["1 kg", "3 kg", "5 kg", "10 kg"],
    type: ["Regular Wash", "Dry Clean", "Ironing Only"],
  },
  cleaning: {
    frequency: ["Once", "Weekly", "Monthly"],
    size: ["1 Hour", "2 Hours", "3 Hours"],
    type: ["Home Cleaning", "Office Cleaning", "Deep Cleaning"],
  },
  water: {
    frequency: ["Daily", "Weekly"],
    size: ["5 L Bottle", "10 L Bottle", "20 L Bottle"],
    type: ["Drinking Water", "Mineral Water"],
  },
};

export default serviceOptions;
