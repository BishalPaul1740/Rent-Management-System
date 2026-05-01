const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const bcrypt = require("bcryptjs");

const User = require("../models/user.model");


// =======================
// LOCAL STRATEGY (Email + Password)
// =======================
passport.use(
  new LocalStrategy(
    {
      usernameField: "email", // use email instead of username
    },
    async (email, password, done) => {
  try {
    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);

    const user = await User.findOne({ email });
    console.log("USER:", user);

    if (!user) {
      return done(null, false, { message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("MATCH:", isMatch);

    if (!isMatch) {
      return done(null, false, { message: "Invalid credentials" });
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
}
  )
);


// =======================
// GOOGLE STRATEGY
// =======================
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;

        let user = await User.findOne({ email });

        if (!user) {
          user = await User.create({
            name: profile.displayName,
            email,
            // password: "google_oauth", // placeholder
            password: null,
            role: "tenant", // default role
          });
        }

        return done(null, user);

      } catch (error) {
        return done(error);
      }
    }
  )
);


// =======================
// SERIALIZE USER (Session)
// =======================
passport.serializeUser((user, done) => {
  done(null, user.id);
});


// =======================
// DESERIALIZE USER
// =======================
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});