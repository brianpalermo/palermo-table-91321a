/* ============================================================
   Kitchen Basics — the building-block how-tos.
   Rendered by app.js. Each guide:
   { id, icon, title, blurb, intro, sections: [ {h, body:[...]} ] }
   A body item is one of:
     "a paragraph string"
     { steps: ["step 1", "step 2"] }        -> numbered
     { list:  ["point", "point"] }          -> bulleted
     { callout: "highlighted tip" }
     { table: { headers:[...], rows:[[...]] } }
   ============================================================ */
window.BASICS = [
  {
    id: "dried-beans",
    icon: "🫘",
    title: "How to Cook Dried Beans",
    blurb: "Instant Pot, Crock-Pot, or stove — a big cheap batch of any bean, no can required.",
    intro: "A one-pound bag of dried beans costs about a dollar, makes roughly the same as four or five cans, and lets you skip all the added sodium. Cook a big batch, then freeze it in 1.5-cup portions (that's about one can) so you always have beans ready. No overnight soak needed in the Instant Pot.",
    sections: [
      {
        h: "Instant Pot (fastest — no soaking)",
        body: [
          { steps: [
            "Rinse 1 lb (about 2 cups) dried beans and pick out any stones or shriveled beans.",
            "Add the beans to the Instant Pot with 6 cups water, 1 tablespoon olive oil (keeps foam down), and 1 teaspoon salt.",
            "Lock the lid, set the valve to Sealing, and cook on High Pressure for the time in the table below.",
            "Let the pressure release naturally for 15 minutes (important — a quick release can split the skins and spray foam), then vent any remaining pressure.",
            "Test a few beans for doneness; if they need more, simmer on Saute a few minutes or pressure-cook 3–5 minutes more.",
            "Drain and use, or cool and freeze in portions with a little of their cooking liquid."
          ] }
        ]
      },
      {
        h: "Pressure-cook times (unsoaked)",
        body: [
          { table: {
            headers: ["Bean", "High Pressure", "Natural release"],
            rows: [
              ["Black beans", "22–25 min", "15 min"],
              ["Pinto beans", "25–28 min", "15 min"],
              ["Chickpeas (garbanzo)", "35–40 min", "15 min"],
              ["Cannellini / great northern", "28–32 min", "15 min"],
              ["Kidney beans", "25–30 min", "15 min"],
              ["Brown/green lentils (no soak)", "10–12 min", "10 min"],
              ["Red lentils (split)", "1–2 min", "10 min"],
              ["Split peas", "12–15 min", "10 min"]
            ]
          } },
          { callout: "Kidney beans must be fully cooked — never eat them undercooked. The pressure cooker handles this easily; just don't undercook." }
        ]
      },
      {
        h: "Crock-Pot (hands-off all day)",
        body: [
          { steps: [
            "Rinse 1 lb dried beans and add to the Crock-Pot with 8 cups water and 1 teaspoon salt.",
            "Cook on Low 7–8 hours or High 4–5 hours, until tender (chickpeas take the longest).",
            "Add a splash more hot water if the beans ever peek above the liquid.",
            "Drain and use, or cool and freeze."
          ] },
          { callout: "Do NOT cook dried kidney beans in a slow cooker from raw — the low temperature can leave a natural toxin intact. Boil kidney beans hard on the stove for 10 minutes first, or just use the Instant Pot or canned." }
        ]
      },
      {
        h: "Stove (no special equipment)",
        body: [
          { steps: [
            "Soak the beans overnight in plenty of water (or quick-soak: boil 2 minutes, cover, rest 1 hour), then drain.",
            "Add to a pot with fresh water to cover by 2 inches and a teaspoon of salt.",
            "Bring to a boil, then reduce to a gentle simmer and cook partly covered until tender: 45–75 minutes for most beans, up to 90 minutes for chickpeas.",
            "Keep the beans submerged, adding hot water as needed."
          ] }
        ]
      },
      {
        h: "Storing your batch",
        body: [
          { list: [
            "Fridge: cooked beans keep 4–5 days in their liquid.",
            "Freezer: freeze in 1.5-cup portions (= one can) with a little liquid, up to 3 months. Thaw overnight or microwave from frozen.",
            "1 lb dried beans ≈ 6 cups cooked ≈ four 15-oz cans."
          ] }
        ]
      }
    ]
  },
  {
    id: "chickpeas",
    icon: "🧆",
    title: "Perfect Chickpeas, Two Ways",
    blurb: "Creamy from scratch for hummus and bowls, or shattering-crispy for snacking.",
    intro: "You two love chickpeas, so they earn their own page. Here's how to cook them tender from dried, and how to turn a can into the crispiest snack in the house.",
    sections: [
      {
        h: "Tender chickpeas from dried",
        body: [
          { steps: [
            "Rinse 1 lb dried chickpeas and pick through them.",
            "Instant Pot: add with 8 cups water, 1 tablespoon olive oil, and 1 teaspoon salt; cook High Pressure 38 minutes with a 15-minute natural release.",
            "For extra-creamy chickpeas (best for hummus), add 1/2 teaspoon baking soda to the cooking water.",
            "Drain, saving a cup of the cooking liquid — it's liquid gold for making hummus silky."
          ] }
        ]
      },
      {
        h: "Crispy chickpeas for snacking",
        body: [
          { steps: [
            "Drain and rinse a can of chickpeas, then roll them in a clean towel until very dry — dryness is everything for crunch.",
            "Air-fry plain at 390°F for 8 minutes to drive off moisture.",
            "Toss with 1 tablespoon olive oil and your seasoning (smoked paprika + garlic powder + salt is a great start).",
            "Air-fry 6–8 minutes more, shaking often, until deep golden and crunchy.",
            "Cool 5 minutes — they crisp up further as they cool."
          ] },
          { callout: "Season AFTER the first cook, not before — spices added too early burn before the chickpeas crisp. See the Smoky Crispy Air-Fryer Chickpeas recipe for the full version." }
        ]
      },
      {
        h: "Good to know",
        body: [
          { list: [
            "Chickpeas are a blood-sugar superstar: their fiber and protein digest slowly and blunt spikes — great for A1C.",
            "Save the liquid from a can (aquafaba) — it whips like egg whites for egg-free recipes.",
            "1 can = about 1.5 cups drained. A batch of dried freezes perfectly for the meal-prep planner."
          ] }
        ]
      }
    ]
  },
  {
    id: "rice-cooker-grains",
    icon: "🍚",
    title: "Rice Cooker Grains 101",
    blurb: "Set-and-forget brown rice, quinoa, and barley — the base of half these meals.",
    intro: "Your rice cooker is the workhorse of this whole plan. Cook a big pot of a whole grain at the start of the week and it feeds bowls, skillets, and stuffed peppers for days. Always choose whole grains — brown rice, quinoa, barley — over white; the extra fiber is exactly what keeps blood sugar steady.",
    sections: [
      {
        h: "Grain-to-water ratios",
        body: [
          { table: {
            headers: ["Grain (1 cup dry)", "Water", "Setting / time", "Yield"],
            rows: [
              ["Brown rice", "2 cups", "Brown rice setting (~45 min)", "3 cups"],
              ["Quinoa", "1¾ cups", "White rice setting (~15 min)", "3 cups"],
              ["Pearled barley", "2½ cups", "Brown rice setting (~50 min)", "3½ cups"],
              ["Old-fashioned oats", "2 cups", "Porridge/white (~20 min)", "2 cups"],
              ["Steel-cut oats", "3 cups", "Porridge setting (~30 min)", "3 cups"]
            ]
          } }
        ]
      },
      {
        h: "The routine",
        body: [
          { steps: [
            "Rinse the grain in a fine strainer until the water runs clear (especially quinoa — it removes a bitter coating).",
            "Add grain and water to the rice cooker with a pinch of salt.",
            "Close the lid and press the matching setting; walk away.",
            "When it finishes, let it rest 5–10 minutes, then fluff with a fork.",
            "Cool leftovers and refrigerate up to 4 days, or freeze flat in zip-top bags for up to 3 months."
          ] },
          { callout: "Day-old refrigerated rice is actually better for fried rice — it's drier and won't clump. And chilling cooked rice forms 'resistant starch' that's easier on blood sugar." }
        ]
      }
    ]
  },
  {
    id: "crispy-tofu",
    icon: "🍢",
    title: "Crispy Tofu Every Time",
    blurb: "Golden, crunchy tofu in the air fryer — no more sad, soggy blocks.",
    intro: "Tofu is a lean, cholesterol-free protein that soaks up whatever flavor you give it. The whole secret to crispy tofu is getting the water out and coating it in a little cornstarch. Buy extra-firm.",
    sections: [
      {
        h: "The method",
        body: [
          { steps: [
            "Press it: wrap the block in a clean towel, set a heavy pan on top, and wait 15 minutes to squeeze out water. (A tofu press works too.)",
            "Cut into 1-inch cubes.",
            "Toss the cubes with 1 tablespoon low-sodium soy sauce, then sprinkle on 2 tablespoons cornstarch and toss until every cube has a light, dry coating.",
            "Drizzle with 1 tablespoon olive oil and toss again.",
            "Air-fry at 400°F for 14–16 minutes, shaking the basket twice, until golden and crisp on all sides.",
            "Toss the hot tofu in your sauce AFTER cooking so it stays crisp."
          ] }
        ]
      },
      {
        h: "Tips",
        body: [
          { list: [
            "Extra-firm or super-firm only — soft and silken tofu won't crisp.",
            "No air fryer? Roast on a parchment-lined sheet pan at 425°F for 25–30 minutes, flipping once.",
            "Freezing and thawing tofu before pressing gives it an even chewier, meatier texture.",
            "Crispy tofu keeps 4 days; re-crisp in the air fryer for 3 minutes — never microwave it if you want the crunch."
          ] }
        ]
      }
    ]
  },
  {
    id: "blood-sugar-plate",
    icon: "🩺",
    title: "Building a Blood-Sugar-Friendly Plate",
    blurb: "The simple plate method behind every recipe here — why it works for A1C and triglycerides.",
    intro: "Every recipe in this app is built on the same idea, so once you understand the plate you can improvise forever. The goal is to slow how fast food turns into blood sugar, and to cut the saturated fat and added sugar that push triglycerides up.",
    sections: [
      {
        h: "The plate, in quarters",
        body: [
          { list: [
            "½ plate non-starchy vegetables — leafy greens, peppers, zucchini, broccoli, tomatoes, cauliflower. Fiber and volume with almost no blood-sugar impact.",
            "¼ plate lean protein — beans, lentils, tofu, fish, eggs, Greek yogurt, or (once a week) very lean red meat. Protein blunts blood-sugar spikes and keeps you full.",
            "¼ plate high-fiber carbs — brown rice, quinoa, barley, whole-wheat pasta, beans, sweet potato. Whole grains and legumes, never white/refined.",
            "A little healthy fat — olive oil, avocado, nuts, seeds, tahini. Slows digestion and supports heart health."
          ] }
        ]
      },
      {
        h: "The habits that move the needle",
        body: [
          { list: [
            "Pair carbs with protein and fat. An apple alone spikes blood sugar; an apple with peanut butter doesn't. This is why the fruit snacks here always include nuts or yogurt.",
            "Fiber is the hero — aim for plenty at every meal. Beans, lentils, vegetables, whole grains, chia and flax all count.",
            "Cut added sugar to near zero. That's why nothing here uses honey, syrup, or sugar; sweetness comes from whole fruit, cinnamon, and vanilla.",
            "Choose fats wisely for triglycerides. Olive oil, nuts, avocado, and especially the omega-3s in salmon/tuna help; butter, cream, and fatty meats hurt.",
            "Fatty fish twice a week. Salmon, tuna, and sardines are among the most effective foods for lowering high triglycerides — the planner nudges you toward two fish dinners a week."
          ] },
          { callout: "This app is designed to support the changes your doctor is likely recommending, but it isn't medical advice. With an A1C that's high and triglycerides over 600, keep working closely with your doctor or a registered dietitian — especially before any big changes, and to track your numbers." }
        ]
      }
    ]
  },
  {
    id: "smoothie-formula",
    icon: "🥤",
    title: "The Smoothie Formula",
    blurb: "Build a balanced, protein-packed smoothie from whatever's in the freezer — no recipe needed.",
    intro: "You already love a frozen-banana-and-peanut-butter smoothie. Here's the formula so you can freestyle any morning and still keep it blood-sugar-smart. The trick is always balancing the fruit with protein, fat, and fiber.",
    sections: [
      {
        h: "Build it in this order",
        body: [
          { list: [
            "1. Liquid (1–1½ cups): unsweetened almond milk, water, or plain nonfat Greek yogurt thinned with water. Never juice.",
            "2. Protein (pick 1–2): 1 scoop protein powder, ½–¾ cup Greek yogurt, or 2 tablespoons peanut butter.",
            "3. Fiber & healthy fat: 1 tablespoon each of ground flaxseed and/or chia seeds; a small handful of oats or nuts.",
            "4. Fruit (1–1½ cups frozen): banana, berries, mango, pineapple, cherries. Frozen = no ice needed and colder, thicker texture.",
            "5. Free flavor: cinnamon, vanilla extract, unsweetened cocoa, fresh ginger, or a big handful of spinach (you won't taste it)."
          ] }
        ]
      },
      {
        h: "The rules that keep it healthy",
        body: [
          { list: [
            "Always include protein AND fiber — that's what turns a sugary fruit slushie into a real, steady breakfast.",
            "Keep fruit to about 1–1½ cups. More than that and the natural sugar adds up fast.",
            "No juice, no honey, no sugar. If you need it sweeter, use a riper banana, more cinnamon, or a few drops of zero-calorie sweetener.",
            "Blend liquid + protein/fat first, add frozen fruit last, and run it a full 60 seconds for silky texture."
          ] },
          { callout: "Meal-prep move: pre-bag fruit portions in the freezer. In the morning, dump a bag in the blender with your liquid and protein — a 2-minute breakfast. See the smoothie recipes for exact combos." }
        ]
      }
    ]
  },
  {
    id: "no-cook-sauces",
    icon: "🥣",
    title: "5 No-Cook Sauces & Dressings",
    blurb: "Keep one or two in the fridge and any bowl of grains and vegetables becomes dinner.",
    intro: "A great sauce is the difference between 'healthy food' and 'food you crave.' All five of these come together in the blender or a jar in five minutes, keep about a week, and have no added sugar.",
    sections: [
      {
        h: "Lemon-tahini sauce",
        body: [
          "Whisk 1/4 cup tahini, juice of 1 lemon, 1 grated garlic clove, 1/4 teaspoon salt, and 3–4 tablespoons warm water until pourable. Drizzles over any grain bowl, roasted vegetables, or falafel."
        ]
      },
      {
        h: "Cilantro-lime Greek yogurt crema",
        body: [
          "Stir 1/2 cup plain nonfat Greek yogurt with the juice of 1 lime, a handful of chopped cilantro, and a pinch of salt. Thin with water to drizzle. The healthy stand-in for sour cream on anything Mexican."
        ]
      },
      {
        h: "Peanut sauce",
        body: [
          "Whisk 3 tablespoons natural peanut butter, 2 tablespoons low-sodium soy sauce, 1 tablespoon rice vinegar, 1 grated garlic clove, 1 teaspoon grated ginger, and warm water to loosen. For tofu, noodles, and slaw bowls."
        ]
      },
      {
        h: "Red wine vinaigrette",
        body: [
          "Shake 3 tablespoons olive oil, 1 tablespoon red wine vinegar, 1 teaspoon dijon, 1/2 teaspoon dried oregano, and a pinch of salt and pepper in a jar. The everyday Mediterranean salad dressing."
        ]
      },
      {
        h: "Quick tzatziki",
        body: [
          "Stir 1 cup Greek yogurt with 1/2 grated-and-squeezed cucumber, 1 grated garlic clove, a squeeze of lemon, and dried dill. Cool sauce for gyro bowls, grilled fish, and vegetables.",
          { callout: "Salt tip: taste before adding more. Cheese, olives, canned beans, and soy sauce already bring plenty of sodium, which matters for heart health." }
        ]
      }
    ]
  },
  {
    id: "meal-prep-playbook",
    icon: "📦",
    title: "The Meal-Prep Playbook",
    blurb: "How to knock out most of a week in one session — and not eat the same thing every day.",
    intro: "The Meal Prep planner builds your week automatically, but here's the thinking behind it so prep day goes smoothly. The goal: cook once, eat all week, without total repetition boredom.",
    sections: [
      {
        h: "Pick your variety split",
        body: [
          "You don't have to cook something different every day. In the planner, choose how many recipes to spread across the week per meal:",
          { list: [
            "1 recipe = make one big batch and eat it all week (easiest prep, most repetition).",
            "2 recipes = a 4+3 split across 7 days (or 3+2 across 5).",
            "3 recipes = a 3+2+2 split — the sweet spot for most people.",
            "Max variety = something different most days (most cooking, least repetition)."
          ] },
          "A common comfortable setup: 2 breakfasts, 2 lunches, 3 dinners a week. Enough variety to stay interested, little enough to actually prep."
        ]
      },
      {
        h: "Cook-day order of operations",
        body: [
          { steps: [
            "Start the longest, hands-off things first: dried beans in the Instant Pot, a big pot of brown rice or quinoa in the rice cooker.",
            "While those run, roast sheet-pan vegetables and chop everything else.",
            "Assemble cold items (overnight oats, chia puddings, mason-jar salads, snack boxes).",
            "Cook the batch mains (soups, chilis, stuffed peppers, grain bowls).",
            "Cool everything, then portion into containers and label with the date."
          ] }
        ]
      },
      {
        h: "What to cook fresh vs. batch",
        body: [
          { list: [
            "Batch ahead: soups, chilis, stews, stuffed peppers, cooked grains, beans, overnight oats, egg bites, energy bites.",
            "Cook fresh day-of: fish (best the day it's cooked), the weekly red-meat night, smoothies (2-minute blend), anything you want crispy.",
            "Re-crisp, don't sog: reheat grain bowls and tofu in the air fryer, not the microwave."
          ] },
          { callout: "Cooked meals are safe about 4 days in the fridge. For days 5–7, freeze those portions and thaw the night before — or split prep into two smaller sessions (say Sunday and Wednesday)." }
        ]
      }
    ]
  },
  {
    id: "shopping-clinton",
    icon: "🛒",
    title: "Stocking Up in Clinton",
    blurb: "The Walmart & Aldi staples that make everything here fast — and what to keep on hand.",
    intro: "Every recipe in this app uses ingredients stocked at the Clinton Walmart Supercenter or Aldi. Keep this core list on hand and most meals become a matter of assembling, not shopping.",
    sections: [
      {
        h: "Pantry backbone",
        body: [
          { list: [
            "Canned beans (black, chickpea, cannellini, pinto) and dried bags of the same",
            "Dried lentils and split peas",
            "Canned tomatoes (diced, crushed, sauce, paste) — buy no-salt-added when you can",
            "Canned tuna and salmon (in water)",
            "Brown rice, quinoa, pearled barley, old-fashioned & steel-cut oats, whole-wheat couscous",
            "Whole-wheat pasta, tortillas, pitas, bread, and buns",
            "Olive oil, vinegars (red wine, balsamic, apple cider, rice), low-sodium soy sauce",
            "Natural peanut butter, tahini, walnuts, almonds, chia seeds, ground flaxseed"
          ] }
        ]
      },
      {
        h: "Fridge & freezer",
        body: [
          { list: [
            "Plain nonfat Greek yogurt, low-fat cottage cheese, feta, part-skim mozzarella, eggs, extra-firm tofu",
            "Unsweetened almond milk",
            "Frozen fruit (banana, berries, mango, pineapple, cherries) for smoothies",
            "Frozen vegetables (broccoli, green beans, stir-fry mix, shelled edamame)",
            "Frozen fish (salmon, tilapia, cod, pollock) and raw shrimp",
            "Your GNC protein powder (vanilla and chocolate)"
          ] }
        ]
      },
      {
        h: "Produce that keeps",
        body: [
          { list: [
            "Onions, garlic, carrots, celery, potatoes, sweet potatoes — last for weeks",
            "Peppers, zucchini, cucumbers, tomatoes, cabbage, broccoli, cauliflower — a week or so",
            "Greens (spinach, kale, romaine), lemons, limes, bananas, apples",
            "Fresh parsley, cilantro, basil, and ginger — the fresh flavor-makers"
          ] },
          { callout: "Aldi is often cheapest for produce, frozen fruit, canned beans, and olive oil. Walmart has the widest selection of frozen fish, tofu, spices, and specialty items like tahini and whole-wheat couscous. Between the two, you're covered." }
        ]
      }
    ]
  },
  {
    id: "instant-pot-eggs",
    icon: "🥚",
    title: "Foolproof Hard-Boiled Eggs",
    blurb: "The Instant Pot 5-5-5 method — eggs that peel like a dream, every time.",
    intro: "Eggs are cheap, high-quality protein and a perfect snack or breakfast add-on. The Instant Pot makes them peel almost effortlessly, but the stove works too.",
    sections: [
      {
        h: "Instant Pot 5-5-5",
        body: [
          { steps: [
            "Pour 1 cup water into the Instant Pot and set the trivet inside.",
            "Place up to a dozen eggs on the trivet.",
            "Cook on High Pressure for 5 minutes.",
            "Let the pressure release naturally for 5 minutes.",
            "Vent the rest, then move the eggs straight into an ice-water bath for 5 minutes.",
            "Peel — the shells slip right off."
          ] }
        ]
      },
      {
        h: "Stove method",
        body: [
          { steps: [
            "Put eggs in a pot and cover with an inch of cold water.",
            "Bring to a boil, then turn off the heat, cover, and let sit 11–12 minutes.",
            "Transfer to an ice-water bath for 5 minutes before peeling."
          ] },
          { callout: "Hard-boiled eggs keep 1 week in the fridge in their shells. Keep a few on hand for the egg-salad recipes, snack boxes, or a fast protein topping on any bowl or salad." }
        ]
      }
    ]
  }
];
