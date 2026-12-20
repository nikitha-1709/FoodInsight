 // ============================================
// FOODINSIGHT - FOOD DELIVERY DATA ANALYSIS
// Complete Frontend JavaScript
// ============================================

Chart.defaults.color = "#c4bce0";
Chart.defaults.font.family = "Inter, sans-serif";

const API_BASE = "";

let cuisineChartInstance;
let deliveryChartInstance;
let ratingChartInstance;
let restaurantChartInstance;

// ============================================
// HELPER FUNCTIONS
// ============================================

async function fetchAPI(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);

    if (!response.ok) {
        throw new Error(`API Error: ${endpoint}`);
    }

    return await response.json();
}

function createGradient(ctx, color1, color2) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    return gradient;
}

function getValue(item, keys, fallback = 0) {
    for (const key of keys) {
        if (item[key] !== undefined && item[key] !== null) {
            return item[key];
        }
    }
    return fallback;
}

// ============================================
// 1. DASHBOARD SUMMARY
// ============================================

async function loadSummary() {
    try {
        const data = await fetchAPI("/api/summary");

        document.getElementById("totalOrders").textContent =
            Number(data.total_orders).toLocaleString("en-IN");

        document.getElementById("totalRevenue").textContent =
            Number(data.total_revenue).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

        document.getElementById("avgDelivery").textContent =
            `${Number(data.average_delivery_time).toFixed(2)} min`;

        document.getElementById("avgPreparation").textContent =
            `${Number(data.average_preparation_time).toFixed(2)} min`;

        document.getElementById("avgRating").textContent =
            `${Number(data.average_rating).toFixed(2)} / 5`;

    } catch (error) {
        console.error("Summary loading error:", error);
    }
}

// ============================================
// 2. ORDERS BY CUISINE
// ============================================

async function loadCuisineChart() {
    try {
        const data = await fetchAPI("/api/cuisines");

        const ctx = document.getElementById("cuisineChart").getContext("2d");

        const gradient = createGradient(ctx, "#c084fc", "#8b5cf6");

        if (cuisineChartInstance) {
            cuisineChartInstance.destroy();
        }

        cuisineChartInstance = new Chart(ctx, {
            type: "bar",

            data: {
                labels: data.map(item => item.cuisine_type),

                datasets: [{
                    label: "Total Orders",
                    data: data.map(item => Number(item.total_orders)),
                    backgroundColor: gradient,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        labels: {
                            color: "#c4bce0"
                        }
                    },

                    tooltip: {
                        backgroundColor: "#211735",
                        titleColor: "#ffffff",
                        bodyColor: "#e9d5ff"
                    }
                },

                scales: {
                    x: {
                        ticks: {
                            color: "#c4bce0",
                            maxRotation: 45,
                            minRotation: 25
                        },
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: "#c4bce0"
                        },
                        grid: {
                            color: "rgba(255,255,255,0.08)"
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Cuisine chart loading error:", error);
    }
}

// ============================================
// 3. AVERAGE DELIVERY TIME
// ============================================

async function loadDeliveryChart() {
    try {
        const data = await fetchAPI("/api/delivery-time");

        const ctx = document.getElementById("deliveryChart").getContext("2d");

        const gradient = createGradient(ctx, "#f472b6", "#db2777");

        if (deliveryChartInstance) {
            deliveryChartInstance.destroy();
        }

        deliveryChartInstance = new Chart(ctx, {
            type: "bar",

            data: {
                labels: data.map(item =>
                    getValue(item, [
                        "day_of_the_week",
                        "day",
                        "weekday",
                        "name"
                    ])
                ),

                datasets: [{
                    label: "Average Delivery Time (Minutes)",

                    data: data.map(item =>
                        Number(getValue(item, [
                            "average_delivery_time",
                            "average_delivery_minutes",
                            "avg_delivery_time",
                            "delivery_time",
                            "average_time"
                        ]))
                    ),

                    backgroundColor: gradient,
                    borderRadius: 12,
                    borderSkipped: false,
                    barPercentage: 0.75
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        labels: {
                            color: "#c4bce0"
                        }
                    },

                    tooltip: {
                        backgroundColor: "#211735"
                    }
                },

                scales: {
                    x: {
                        ticks: {
                            color: "#c4bce0"
                        },
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: "#c4bce0"
                        },
                        grid: {
                            color: "rgba(255,255,255,0.08)"
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Delivery chart loading error:", error);
    }
}

// ============================================
// 4. RESTAURANT RATING DISTRIBUTION
// FIXED USING API FIELDS: rating, total_orders
// ============================================

async function loadRatingChart() {
    try {
        const data = await fetchAPI("/api/ratings");

        const ctx = document.getElementById("ratingChart").getContext("2d");

        if (ratingChartInstance) {
            ratingChartInstance.destroy();
        }

        ratingChartInstance = new Chart(ctx, {
            type: "doughnut",

            data: {
                labels: data.map(item => `${item.rating} Stars`),

                datasets: [{
                    label: "Total Orders",

                    data: data.map(item => Number(item.total_orders)),

                    backgroundColor: [
                        "#8b5cf6",
                        "#a78bfa",
                        "#c084fc"
                    ],

                    borderColor: "#211735",
                    borderWidth: 3,
                    hoverOffset: 12
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "55%",

                plugins: {
                    legend: {
                        position: "bottom",

                        labels: {
                            color: "#c4bce0",
                            padding: 15
                        }
                    },

                    tooltip: {
                        backgroundColor: "#211735",

                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw} orders`;
                            }
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Rating chart loading error:", error);
    }
}

// ============================================
// 5. TOP RESTAURANTS
// ============================================

async function loadRestaurantChart() {
    try {
        const data = await fetchAPI("/api/restaurants");

        const ctx = document.getElementById("restaurantChart").getContext("2d");

        const gradient = createGradient(ctx, "#f472b6", "#a855f7");

        if (restaurantChartInstance) {
            restaurantChartInstance.destroy();
        }

        restaurantChartInstance = new Chart(ctx, {
            type: "bar",

            data: {
                labels: data.map(item => item.restaurant_name),

                datasets: [{
                    label: "Total Orders",
                    data: data.map(item => Number(item.total_orders)),
                    backgroundColor: gradient,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        labels: {
                            color: "#c4bce0"
                        }
                    },

                    tooltip: {
                        backgroundColor: "#211735",

                        callbacks: {
                            afterLabel: function(context) {
                                const restaurant = data[context.dataIndex];

                                return `Average Rating: ${
                                    Number(restaurant.average_rating).toFixed(2)
                                } / 5`;
                            }
                        }
                    }
                },

                scales: {
                    x: {
                        ticks: {
                            color: "#c4bce0",
                            maxRotation: 45,
                            minRotation: 25
                        },
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: "#c4bce0"
                        },
                        grid: {
                            color: "rgba(255,255,255,0.08)"
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Restaurant chart loading error:", error);
    }
}

// ============================================
// 6. DASHBOARD INSIGHTS
// ============================================

async function loadInsights() {
    try {
        const cuisineData = await fetchAPI("/api/cuisines");
        const restaurantData = await fetchAPI("/api/restaurants");
        const deliveryData = await fetchAPI("/api/delivery-time");
        const summaryData = await fetchAPI("/api/summary");

        const insightsList = document.getElementById("insightsList");

        if (!insightsList) {
            return;
        }

        const topCuisine = [...cuisineData].sort(
            (a, b) => Number(b.total_orders) - Number(a.total_orders)
        )[0];

        const topRestaurant = [...restaurantData].sort(
            (a, b) => Number(b.total_orders) - Number(a.total_orders)
        )[0];

        const fastestDelivery = [...deliveryData].sort(
            (a, b) =>
                Number(getValue(a, [
                    "average_delivery_time",
                    "average_delivery_minutes",
                    "avg_delivery_time",
                    "delivery_time",
                    "average_time"
                ])) -
                Number(getValue(b, [
                    "average_delivery_time",
                    "average_delivery_minutes",
                    "avg_delivery_time",
                    "delivery_time",
                    "average_time"
                ]))
        )[0];

        const fastestDay = fastestDelivery
            ? getValue(fastestDelivery, [
                "day_of_the_week",
                "day",
                "weekday",
                "name"
            ])
            : "N/A";

        const fastestTime = fastestDelivery
            ? Number(getValue(fastestDelivery, [
                "average_delivery_time",
                "average_delivery_minutes",
                "avg_delivery_time",
                "delivery_time",
                "average_time"
            ])).toFixed(2)
            : "N/A";

        insightsList.innerHTML = `
            <li>
                <strong>🍽️ Most Popular Cuisine:</strong>
                ${topCuisine.cuisine_type}
                with ${Number(topCuisine.total_orders).toLocaleString("en-IN")}
                orders.
            </li>

            <li>
                <strong>🏆 Top Restaurant:</strong>
                ${topRestaurant.restaurant_name}
                received ${Number(topRestaurant.total_orders).toLocaleString("en-IN")}
                orders.
            </li>

            <li>
                <strong>🚚 Fastest Delivery:</strong>
                ${fastestDay} has an average delivery time of
                ${fastestTime} minutes.
            </li>

            <li>
                <strong>⭐ Average Rating:</strong>
                Customers rated restaurants an average of
                ${Number(summaryData.average_rating).toFixed(2)} out of 5.
            </li>

            <li>
                <strong>📦 Total Orders:</strong>
                ${Number(summaryData.total_orders).toLocaleString("en-IN")}
                orders were analyzed.
            </li>
        `;

    } catch (error) {
        console.error("Insights loading error:", error);
    }
}

// ============================================
// 7. INITIALIZE DASHBOARD
// ============================================

async function initializeDashboard() {
    console.log("FoodInsight Dashboard Initializing...");

    await loadSummary();

    await Promise.all([
        loadCuisineChart(),
        loadDeliveryChart(),
        loadRatingChart(),
        loadRestaurantChart(),
        loadInsights()
    ]);

    console.log("FoodInsight Dashboard Loaded Successfully!");
}

// ============================================
// START DASHBOARD
// ============================================

document.addEventListener("DOMContentLoaded", function() {
    initializeDashboard();
});