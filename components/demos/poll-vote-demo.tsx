import { PollVote } from "@/components/beui/poll-vote"

export default function PollVoteDemo() {
  return (
    <PollVote
      labels={{ poll: "Where should the team dinner be?" }}
      options={[
        { id: "river", label: "By the river", votes: 14 },
        { id: "office", label: "Near the office", votes: 9 },
        { id: "home", label: "At Mali's", votes: 5 },
      ]}
    />
  )
}
