I want to build a blog-writer-system that uses a combination of slash commands and agents to automate blog writing for me. 

Here's the process: 
1. First there will be a user defined writer-profile config file which will have following details: 
	   1. Company Name, website, blogs repo URL (mandatory for internal linking), Description 
	   2. Target Audience/ICP Details 
	   3. Writing Style (For Articles - with word limit and For FAQs - with word limit, as separate entries) 
	   4. Optimized for Which search engine (Google or Bing) 
	   5. Infographic Requirements (No of Infographics required, instructructions to generate prompt for nano banana pro)

2. Then user will create a "generator" config using writer-profile and a "primary keyword" for the blog

3. Then User trigger a slash command named "write-blog" with mandatory argument as generator with value (as the name of generator config with writer-profile and primary keyword)
   i.e. /write-blog 

The slash command trigger a series of sub-agents using above inputs and outputs for each sub-agent as follows:
1. Research Subagent
   Inputs Available: 
   - Writing Style
   - Primary Keyword
   Envoke web search and searches for page 1 and page 2 results based on the keyword to understand what to write for getting top rank on the keyword
2. Outline Subagent
   Inputs Available:
   - Target Audience/ICP Details 
   - Writing Style (only of articles)
   - Optimized for Which search engine
   - Primary Keyword
   - Output of research subagent
   This subagent will use all the input to be able to define H1 (Title/Heading), H2, H3 and H4 defining the outline and structure of the entire blog
3. Writer Subagent
   This is the main subagent that writes blogs. 
   Inputs Available:
   - Target Audience/ICP Details 
   - Writing Style (only of articles)
   - Optimized for Which search engine
   - Primary Keyword
   - Output of research subagent
   - Output of Outline (Blog will be written strictly as per this)
   The Writer Subagent will write the entire blog adhering to the word limit in the writing style of articles. 
4. FAQ Subagent
   This is a subagent that generates FAQs which will cover all questions with answers that are related to the primary keyword as highlighted in research agent's output but not covered under Writer Subagent's output.
   Inputs Available:
   - Writing Style for FAQs
   - Primary Keyword
   - Writer Subagent's output
5. Infographic Subagent
   This will generate prompts for generating infographics for the blog using nano banana pro (gemini 3 pro image) using the Infographic requirements and written blog (Writer Subagent's output)
   Inputs Available:
   - Infographic Requirements
   - Writer Subagent's output
6. SEO and Reviewer Subagent
   Inputs Available:
   - Company Name, website, blogs repo URL
   - Writing Style (For Articles - with word limit and For FAQs - with word limit, as separate entries)
   - Writer Subagent's Output
   - FAQ Subagent's Output
   This subagent will check the written blog and FAQ against the writing style guidelines provided, make minor tweaks if needed - writing consolidated blog with content + FAQs. then it will give suggestions for linking this newly written blog the existing blogs available in the blogs repo URL (by searching internet for the same), combining everything in single file.

After All agents are run, the final output folder will have the following
- Researcher Subagent's output
- Outline Subagent's output
- Writer Subagent's output
- FAQ Subagent's output
- Infographic Subagent's output
- SEO and Reviewer Subagent's Output
