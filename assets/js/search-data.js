// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "For a complete list of publications, please visit my Google Scholar page.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching interest includes Deep Learning, Reinforcement Learning,...",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-aimslab",
          title: "aimslab",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/aimslab/";
          },
        },{id: "nav-service",
          title: "service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-started-my-ph-d-in-computer-science-at-the-university-of-memphis",
          title: 'I started my Ph.D. in Computer Science at the University of Memphis.',
          description: "",
          section: "News",},{id: "news-i-presented-my-research-at-the-16th-cs-research-symposium",
          title: 'I presented my research at the 16th CS Research Symposium.',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-ieee-international-conference-on-robotics-and-automation-icra-21",
          title: 'Our paper was accepted at the IEEE International Conference on Robotics and Automation...',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-international-conference-on-machine-learning-icml-21",
          title: 'Our paper was accepted at the International Conference on Machine Learning (ICML’21).',
          description: "",
          section: "News",},{id: "news-i-received-my-master-s-in-computer-science-from-the-university-of-memphis",
          title: 'I received my master’s in Computer Science from the University of Memphis.',
          description: "",
          section: "News",},{id: "news-i-presented-my-research-at-the-iucrc-research-meeting-in-indianapolis",
          title: 'I presented my research at the IUCRC research meeting in Indianapolis.',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-international-conference-on-robots-and-systems-iros-23",
          title: 'Our paper was accepted at the International Conference on Robots and Systems (IROS’23)....',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-international-conference-on-robots-and-systems-iros-23",
          title: 'Our paper was accepted at the International Conference on Robots and Systems (IROS’23)....',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-international-conference-on-intelligent-transportation-systems-itsc-23",
          title: 'Our paper was accepted at the International Conference on Intelligent Transportation Systems (ITSC’23)....',
          description: "",
          section: "News",},{id: "news-i-received-the-graduate-student-association-travel-funding-at-the-university-of-memphis",
          title: 'I received the Graduate Student Association Travel Funding at the University of Memphis....',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-ph-d-proposal",
          title: 'I successfully defended my Ph.D. proposal.',
          description: "",
          section: "News",},{id: "news-i-was-awarded-the-college-of-arts-and-sciences-travel-enrichment-grant-at-the-university-of-memphis",
          title: 'I was awarded the College of Arts and Sciences Travel Enrichment Grant at...',
          description: "",
          section: "News",},{id: "news-i-presented-my-paper-as-oral-and-poster-presentations-at-iros-23",
          title: 'I presented my paper (as oral and poster presentations) at IROS’23.',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-ph-d-dissertation-titled-a-machine-learning-driven-approach-for-next-generation-traffic-control-system-for-autonomous-vehicles",
          title: 'I successfully defended my Ph.D. dissertation titled A Machine Learning-Driven Approach for Next-Generation...',
          description: "",
          section: "News",},{id: "news-i-joined-the-school-of-computing-at-wichita-state-university-as-a-tenure-track-assistant-professor",
          title: 'I joined the School of Computing at Wichita State University as a tenure-track...',
          description: "",
          section: "News",},{id: "news-yassine-ibork-joined-the-aims-lab-as-a-ph-d-student-in-spring-2025-welcome-yassine",
          title: 'Yassine Ibork joined The AIMS Lab as a Ph.D. Student in Spring 2025....',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-21st-international-wireless-communications-amp-amp-mobile-computing-conference-iwcmc-25",
          title: 'Our paper was accepted at the 21st International Wireless Communications &amp;amp;amp; Mobile Computing...',
          description: "",
          section: "News",},{id: "news-our-proposal-was-accepted-for-funding-by-the-fare-mutual-mentoring-grant-wichita-state-university-i-will-serve-as-co-pi",
          title: 'Our proposal was accepted for funding by the FARE Mutual Mentoring Grant (Wichita...',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-international-conference-on-intelligent-robots-and-systems-iros-25",
          title: 'Our paper was accepted at the International Conference on Intelligent Robots and Systems...',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-european-journal-of-agronomy",
          title: 'Our paper was accepted at the European Journal of Agronomy.',
          description: "",
          section: "News",},{id: "news-nhat-ha-nguyen-joined-the-aims-lab-as-a-ph-d-student-in-fall-2025-welcome-ha",
          title: 'Nhat Ha Nguyen joined The AIMS Lab as a Ph.D. Student in Fall...',
          description: "",
          section: "News",},{id: "news-parasa-chad-joined-the-aims-lab-as-a-ph-d-student-in-fall-2025-welcome-chad",
          title: 'Parasa Chad joined The AIMS Lab as a Ph.D. Student in Fall 2025....',
          description: "",
          section: "News",},{id: "news-our-proposal-was-accepted-for-funding-by-kansas-nsf-epscor-i-will-serve-as-a-co-pi",
          title: 'Our proposal was accepted for funding by Kansas NSF EPSCoR. I will serve...',
          description: "",
          section: "News",},{id: "news-one-paper-was-submitted-to-acm-computing-surveys",
          title: 'One paper was submitted to ACM Computing Surveys',
          description: "",
          section: "News",},{id: "news-i-was-invited-to-be-a-guest-editor-for-the-special-issue-on-sustainable-and-smart-transportation-systems-electrification-alternative-fuels-and-green-mobility",
          title: 'I was invited to be a guest editor for the special issue on...',
          description: "",
          section: "News",},{id: "news-our-proposal-was-funded-by-the-regional-institute-on-aging-ria",
          title: 'Our proposal was funded by the Regional Institute on Aging (RIA)',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-ieee-globecom-2026",
          title: 'Our paper was accepted at IEEE GLOBECOM 2026.',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-at-the-ieee-consumer-communications-amp-amp-networking-conference-ccnc-27",
          title: 'Our paper was accepted at the IEEE Consumer Communications &amp;amp;amp; Networking Conference (CCNC’27)....',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%6F%6B%65%73.%64%61%73@%77%69%63%68%69%74%61.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/lokesh-c-das# your GitHub user name", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ldas", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Lokesh-Das/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=72vb6msAAAAJ", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://www.wichita.edu/profiles/academics/engineering/SoC/01_Faculty/Das-Lokesh.php", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
