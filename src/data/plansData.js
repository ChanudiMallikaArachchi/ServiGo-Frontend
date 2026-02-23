// const plansData = {


//   laundry_weekly: {
//     service: "Laundry",
//     frequency: "4 times per week",
//     plan: "Weekly",
//     duration: "1 week",
//     services: 4,
//     price: "LKR 2 000",
//     endDate = startDate + 7 days
// },

//   laundry_monthly: {
//     service: "Laundry",
//     frequency: "3 times per week",
//     plan: "Monthly",
//     duration: "1 Month",
//     services: 12,
//     price: "LKR 7 000",
//     endDate = startDate + 1 month
//   },

//   cleaning_weekly: {
//     service: "Cleaning",
//     frequency: "4 times per week",
//     plan: "Weekly",
//     duration: "1 week",
//     services: 4,
//     price: "LKR 3 000"
//   },

//   cleaning_monthly: {
//     service: "Cleaning",
//     frequency: "3 times per week",
//     plan: "Monthly",
//     duration: "1 Month",
//     services: 12,
//     price: "LKR 11 000"
//   },

//   drinking_weekly: {
//     service: "Drinking Water Delivery",
//     frequency: "4 times per week",
//     plan: "Weekly",
//     duration: "1 week",
//     services: 4,
//     price: "LKR 2 000"
//   },

//   drinking_monthly: {
//     service: "Drinking Water Delivery",
//     frequency: "3 times per week",
//     plan: "Monthly",
//     duration: "1 month",
//     services: 12,
//     price: "LKR 7 000"
//   }
// };

// export default plansData;

const plansData = {
  laundry_weekly: {
    serviceId: "laundry",
    serviceName: "Laundry",
    planId: "weekly",
    durationDays: 7,
    servicesPerPeriod: 4,
    price: 2000,
    details: {
      size: "5 kg per service",
      type: "Normal clothes only",
      frequency: "1 pickup per week"
    }
  },

  laundry_monthly: {
    serviceId: "laundry",
    serviceName: "Laundry",
    planId: "monthly",
    durationDays: 30,
    servicesPerPeriod: 12,
    price: 7000,
    details: {
      size: "5 kg per service",
      type: "Normal clothes only",
      frequency: "1 pickup per week"
    }
  },

  cleaning_weekly: {
    serviceId: "cleaning",
    serviceName: "Cleaning",
    planId: "weekly",
    durationDays: 7,
    servicesPerPeriod: 4,
    price: 3000,
    details: {
      frequency: "3 hours per visit",
      type: "Basic + Kitchen cleaning",
      size: "Up to 2 rooms"
    }
  },

  cleaning_monthly: {
    serviceId: "cleaning",
    serviceName: "Cleaning",
    planId: "monthly",
    durationDays: 30,
    servicesPerPeriod: 12,
    price: 11000,
    details: {
      frequency: "3 hours per visit",
      type: "Basic + Kitchen cleaning",
      size: "Up to 2 rooms"
    }
  },

  drinking_weekly: {
    serviceId: "drinking",
    serviceName: "Drinking Water Delivery",
    planId: "weekly",
    durationDays: 7,
    servicesPerPeriod: 4,
    price: 2000,
    details: {
      size: "20 L",
      type: "4 bottles",
      frequency: "Once per week"
    }
  },

  drinking_monthly: {
    serviceId: "drinking",
    serviceName: "Drinking Water Delivery",
    planId: "monthly",
    durationDays: 30,
    servicesPerPeriod: 12,
    price: 7000,
    details: {
      size: "20 L",
      type: "4 bottles",
      frequency: "Once per week"
    }
  }
};


export default plansData;
