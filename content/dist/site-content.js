"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.getVolunteerContent = exports.volunteerContent = exports.eventsContent = exports.classPageContent = exports.getMembershipContent = exports.membershipContent = exports.servicesContent = exports.facilitiesContent = exports.aboutContent = exports.facilitySlug = void 0;
exports.facilitySlug = function (title) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
};
exports.aboutContent = {
    title: "About",
    timeline: [
        {
            title: "Formation of CACTA",
            date: "Fall 1982",
            image: "/Controlroom.jpg",
            description: "Began as an informal study group known as the Capital Area Community Television Association (CACTA)."
        },
        {
            title: "Nonprofit Incorporation",
            date: "1983",
            image: "/Controlroom.jpg",
            description: "CACTA was officially incorporated as a nonprofit corporation."
        },
        {
            title: "New Cable Franchise",
            date: "1985",
            image: "/Controlroom.jpg",
            description: "Olympia granted a new cable television franchise to TeleCommunications Inc. (TCI). The agreement required TCI to provide a community channel, facility space, production equipment, and other resources to support community access television. The cable system was later sold to AT&T Cable and eventually acquired by Comcast."
        },
        {
            title: "Transition to TCTV",
            date: "1986",
            image: "10th_anniversary_cake.webp",
            description: "CACTA changed its name to Thurston Community Television (TCTV). The organization signed service contracts with Olympia, Lacey, and Thurston County to manage public resources and develop educational and governmental access programming."
        },
        {
            title: "Tumwater Joins",
            date: "1995",
            image: "/Controlroom.jpg",
            description: "Tumwater officially signed a contract with TCTV."
        },
        {
            title: "Rebranding to TCMedia",
            date: "2016",
            image: "/Controlroom.jpg",
            description: "Recognizing shifts in television technology and distribution platforms, the organization registered a new tradename and became Thurston Community Media (TCMedia)."
        },
        {
            title: "Shift to Media Arts Organization",
            date: "2023",
            image: "/Controlroom.jpg",
            description: "TCMedia ceased providing governmental and educational access but maintained its Public Access cable channel. The organization transitioned into a media arts hub, focusing on providing tools and training for media makers, with distribution via the internet and cable channel 22."
        },
    ]
};
exports.facilitiesContent = {
    title: "Facilities",
    intro: "Take a look at our state-of-the-art facilities, designed to meet all your creative and production needs. Whether you're looking for a professional studio space, a fully equipped podcast suite, or a versatile green screen setup, we have everything you need to bring your vision to life. Explore our spaces and see how we can support your next project.",
    pricing: "TCMedia in Olympia offers professional studio rentals, including Studio A at $100/hr (rental only) or $150/hr with staff, Studio B at $75/hr (rental only) or $100/hr with staff, and smaller suites like podcast and editing at $50-$65/hr.",
    spaces: [
        {
            title: "Studio A", description: "Our largest studio for video production, photography, and live broadcasts.", rental: [{ title: "Rental Only", price: "From $100/hr", description: "For experienced creators, production teams, or individuals who already know how to operate equipment and manage their shoots.", details: ["Selected studio space, installed lights, and available furnishings", "Basic technical orientation if requested in advance", "Open to members and non-members, with rental hours available up to 9:00 PM", "You bring the crew and operate the cameras, lighting, and audio"] },
                { title: "Rental with Staff Assistance", price: "From $150/hr", description: "Hands-on help for new creators or complex productions.", details: ["Everything in Rental Only", "Production assistant for setup and breakdown", "Camera operation or technical support", "Lighting, audio, framing, troubleshooting, and file-transfer help"] }]
        },
        {
            title: "Control Room", description: "A production control room for monitoring, switching, and managing studio shoots."
        },
        {
            title: "Studio B", description: "A flexible studio space with installed lighting, backdrop, cameras, microphones, Wi-Fi, and power.", rental: [{ title: "Studio B (Rental Only)", price: "From $75/hr", description: "A flexible studio with installed lights, backdrop, basic furniture, cameras, microphones, Wi-Fi, and power.", details: ["Self-operated studio camera and microphone setup", "You operate equipment, set up lighting and cameras, and save your files", "Available up to 9:00 PM"] }, { title: "Studio B (with Staff Assistance)", price: "From $100/hr", description: "Studio B supported by a TCMedia team member.", details: ["Lighting setup, camera operation or live switching", "Audio checks, microphone setup, and media transfer assistance"] }]
        },
        {
            title: "Podcast Suite", description: "A sound-treated room with a 2-4 microphone setup for clean podcast recordings.", rental: [{ title: "Prices", price: "$50/hr rental only | $65/hr with staff", description: "A sound-treated room with a 2-4 microphone setup and Rodecaster Pro or similar audio board.", details: ["Record to SD card or computer", "Staff can manage levels, setup, recording, and file transfer"] }]
        },
        {
            title: "Edit Suite & Music/VO Room", description: "A dedicated editing suite and sound-isolated room for post-production, music, and voice-over work.", rental: [{ title: "Prices", price: "$50/hr rental only | $65/hr with staff", description: "A dedicated editing suite and sound-isolated room for post-production, music, and voice-over work.", details: ["Self-managed or staff-assisted recording and editing", "Help with microphone position, acoustic settings, DAW setup, file transfer, and backup"] }]
        },
    ],
    rentalServices: [
        {
            title: "Studio B (Rental Only)", price: "From $75/hr", description: "A flexible studio with installed lights, backdrop, basic furniture, cameras, microphones, Wi-Fi, and power.", details: ["Self-operated studio camera and microphone setup", "You operate equipment, set up lighting and cameras, and save your files", "Available up to 9:00 PM"]
        },
        {
            title: "Studio B (with Staff Assistance)", price: "From $100/hr", description: "Studio B supported by a TCMedia team member.", details: ["Lighting setup, camera operation or live switching", "Audio checks, microphone setup, and media transfer assistance"]
        },
        {
            title: "Music/Voice-Over Suite", price: "$50/hr rental only | $65/hr with staff", description: "A sound-isolated recording booth with a high-quality microphone, headphones, and audio interface.", details: ["Self-managed or staff-assisted recording", "Help with microphone position, acoustic settings, DAW setup, file transfer, and backup"]
        },
        {
            title: "Editing Suite", price: "$50/hr rental only | $65/hr with staff", description: "A personal editing suite with an iMac and Final Cut Pro.", details: ["Staff-assisted sessions include editing insight, monitoring, and file-transfer support"]
        },
        {
            title: "Podcast Suite", price: "$50/hr rental only | $65/hr with staff", description: "A sound-treated room with a 2-4 microphone setup and Rodecaster Pro or similar audio board.", details: ["Record to SD card or computer", "Staff can manage levels, setup, recording, and file transfer"]
        },
    ],
    services: [
        { title: "Video Production & Media Training", description: "Explore our range of video production services tailored to your needs. From filming to post-production, we bring your vision to life. Let us help you share your story with the world." },
        { title: "Equipment Access & VHS Digitizing Service", description: "Take advantage of our state-of-the-art facilities and studios for your next project. Rent our studios, access professional equipment, and digitize your tapes." },
        { title: "Educational Programs", description: "Join our community outreach initiatives and engage in educational programs to learn media skills and empower yourself." },
        { title: "Collaborative Projects", description: "Get involved through volunteer opportunities. Collaborate on projects that promote community engagement and social impact." },
    ]
};
exports.servicesContent = {
    title: "Services",
    subtitle: "Professional spaces. Community access.",
    intro: "TCMedia's state-of-the-art studios are open and ready for your next production, podcast, photo shoot, meeting, or livestream. You don't need to be a member — anyone can rent our facilities!",
    hours: [
        "Tuesday-Friday 11:00AM - 6:00PM",
        "After hours: Friday 6:00 PM - 9:00 PM | Saturday & Sunday 11:00AM - 6:00PM",
        "Studio & Edit Suite by appointment. Reserve by phone or email at least 4 days prior.",
        "Call (360) 956-3100 to book or inquire about our facilities.",
    ],
    items: [
        { title: "Branded Video Promo", price: "$65/hr members | $85/hr non-members", description: "Staff-assisted branded video production for organizations, businesses, and creators." },
        { title: "Equipment Rental", price: "Prices vary", description: "Rent equipment for film projects, photography, event recording, or exploring new production tools." },
        { title: "Video Digitization", price: "$15 per tape", description: "Convert VHS or camcorder tapes to digital formats. Compatible with video players with RCA/composite or S-Video outputs." },
        { title: "Personalized Media Training", price: "From $65/hr per person", description: "One-on-one or small-group training for studio equipment, media software, and content production." },
        { title: "Photography Editing Class", price: "From $65/hr per person", description: "Learn photo organization, Adobe Lightroom, presets, color grading, and masking." },
    ]
};
exports.membershipContent = {
    title: "Membership",
    intro: "Browse membership tiers to find the right fit for your needs, and explore transparent pricing for studio rentals, production services, and personalized one-on-one training.",
    note: "Payment can be made annually or monthly. Annual plans last 12 months from the date of payment. Monthly plans renew automatically until canceled. Nonprofits and individuals can request a scholarship or waiver.",
    plans: [
        { title: "Media Maker", price: "$25/month or $275 annually", description: "For community creators who want access to production facilities, professional equipment, training, and distribution on all platforms including the TCMedia channel.", details: ["Production Studio A and Control Room", "Audio Booth, Editing, and Podcast Suites", "HD, 4K, and DSLR cameras and accessories", "$65 per staff-assisted hour"] },
        { title: "Non-Profit Organizations", price: "$50/month or $550 annually", description: "Media Maker benefits for one associate, plus a 15% discount on TCMedia professional production services and custom training classes.", details: ["One main account holder plus 3 authorized personnel", "15% discount on professional production services and custom training classes"] },
        { title: "Business/Government", price: "$75/month or $825 annually", description: "For businesses, government agencies, and high-earning content creators making $1,000 or more per month in media revenue.", details: ["One main account holder plus 3 authorized personnel", "15% discount on rentals, professional production services, and custom training classes"] },
    ],
    training: { title: "Personalized Media Training", price: "$65/hr", description: "Customized, hands-on support for studio technology, equipment operation, software, or a focused small-group media topic." }
};
function getMembershipContent() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, exports.membershipContent];
        });
    });
}
exports.getMembershipContent = getMembershipContent;
exports.classPageContent = {
    title: "Classes",
    intro: "Registrations are open for media workshops! Take a look at our class catalog listed below. Class registrations are handled through the City of Olympia. Follow the links under each class to enroll.",
    benefits: ["Practicing Effective Communication", "Confidence Building", "Preparation and Practice for Real World Scenarios", "Relationship Strengthening", "Experience Handling Unexpected Situations"]
};
exports.eventsContent = {
    title: "Events",
    intro: "Join TCMedia for events, workshops, and community gatherings that bring local creators together and celebrate media arts."
};
exports.volunteerContent = {
    title: "Volunteer",
    subtitle: "Participate and Make a Difference​",
    intro: "TCMedia is powered by community members who care about local stories, media access, and creative learning. Whether you have technical skills or just a willingness to help, there is a role for you.",
    opportunities: [
        {
            title: "Production Support",
            description: "Help with camera setup, lighting, audio checks, and live event support for community programming.",
            details: ["Assist with outside broadcasts and studio shoots", "Support creators before, during, and after recordings", "Learn production workflows from experienced volunteers"]
        },
        {
            title: "Studio and Edit Room Help",
            description: "Guide members through equipment use and help maintain tidy, welcoming creative spaces.",
            details: ["Open doors and assist with check-in for rentals", "Help troubleshoot basic equipment issues", "Keep studios organized and ready for the next session"]
        },
        {
            title: "Community Outreach",
            description: "Represent TCMedia at events, workshops, and neighborhood outreach efforts that connect residents to local media resources.",
            details: ["Promote classes, trainings, and public access opportunities", "Connect residents with media-making resources", "Help build relationships with schools and nonprofits"]
        },
    ],
    steps: [
        "Reach out to TCMedia to share your interests and availability.",
        "Attend a brief orientation and learn about the volunteer roles we are currently filling.",
        "Start with a small project or shift and grow into the area you enjoy most.",
    ]
};
function getVolunteerContent() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, exports.volunteerContent];
        });
    });
}
exports.getVolunteerContent = getVolunteerContent;
