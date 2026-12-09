"use strict";var Rr=Object.create;var We=Object.defineProperty;var Ar=Object.getOwnPropertyDescriptor;var Pr=Object.getOwnPropertyNames;var Er=Object.getPrototypeOf,Cr=Object.prototype.hasOwnProperty;var fr=(e,n)=>{for(var t in n)We(e,t,{get:n[t],enumerable:!0})},$t=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of Pr(n))!Cr.call(e,a)&&a!==t&&We(e,a,{get:()=>n[a],enumerable:!(r=Ar(n,a))||r.enumerable});return e};var Oe=(e,n,t)=>(t=e!=null?Rr(Er(e)):{},$t(n||!e||!e.__esModule?We(t,"default",{value:e,enumerable:!0}):t,e)),Dr=e=>$t(We({},"__esModule",{value:!0}),e);var Do={};fr(Do,{default:()=>fo});module.exports=Dr(Do);var bt=require("@raycast/api"),It=require("@raycast/utils"),Ae=require("react");var ea=require("@octokit/rest"),ta=require("@raycast/api"),aa=require("@raycast/utils"),ra=require("graphql-request");var b=Oe(require("graphql-tag")),Be=b.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,xr=b.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${Be}
`,ie=b.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Le=b.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${ie}
`,Ke=b.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${Le}
  ${Be}
  ${ie}
`,Ur=b.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${Le}
  ${Be}
  ${ie}
`,Qt=b.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,Wt=b.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,Kt=b.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,hr=b.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Yt=b.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${Le}
  ${hr}
`,Xt=b.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${Be}
  ${Le}
  ${ie}
`,vr=b.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    reviews(first: 10, states: [PENDING, APPROVED, CHANGES_REQUESTED]) {
      totalCount
      nodes {
        state
        author {
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${Be}
  ${Le}
  ${ie}
`,_r=b.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,Zt=b.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Mt=b.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,Tr=b.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,wr=b.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Or=b.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Br=b.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Lr=b.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${xr}
`,qr=b.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,Vr=b.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${ie}
`,Nr=b.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Fr=b.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ur}
`,kr=b.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Ke}
`,jr=b.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Ke}
`,zr=b.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Gr=b.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Hr=b.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,$r=b.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Qr=b.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Wr=b.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${Ke}
`,Kr=b.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Qt}
`,Yr=b.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Wt}
`,Xr=b.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Qt}
  ${Wt}
`,Zr=b.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Kt}
`,Jr=b.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Kt}
`,en=b.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,tn=b.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Yt}
`,an=b.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Xt}
`,rn=b.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${vr}
`,nn=b.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${ie}
`,on=b.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,sn=b.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${_r}
`,un=b.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pn=b.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ln=b.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,cn=b.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,yn=b.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,dn=b.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Sn=b.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,bn=b.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,In=b.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,gn=b.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Mn=b.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,mn=b.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Rn=b.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,An=b.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Pn=b.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${Xt}
`,En=b.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Mt}
`,Cn=b.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${Mt}
`,fn=b.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,Dn=b.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,xn=b.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${Zt}
  ${ie}
`,Un=b.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${Zt}
`,hn=b.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${Ke}
`,vn=b.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${Tr}
`,_n=b.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Tn=b.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,wn=b.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${Mt}
`,On=b.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${ie}
  ${Yt}
`,Bn=b.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${ie}
`,Ln=b.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,qn=(e,n,t,r)=>e();function Jt(e,n=qn){return{createLinkedBranch(t,r,a){return n(o=>e.request({document:wr,variables:t,requestHeaders:{...r,...o},signal:a}),"createLinkedBranch","mutation",t)},createRef(t,r,a){return n(o=>e.request({document:Or,variables:t,requestHeaders:{...r,...o},signal:a}),"createRef","mutation",t)},deleteLinkedBranch(t,r,a){return n(o=>e.request({document:Br,variables:t,requestHeaders:{...r,...o},signal:a}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,a){return n(o=>e.request({document:Lr,variables:t,requestHeaders:{...r,...o},signal:a}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,a){return n(o=>e.request({document:qr,variables:t,requestHeaders:{...r,...o},signal:a}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,a){return n(o=>e.request({document:Vr,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,a){return n(o=>e.request({document:Nr,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,a){return n(o=>e.request({document:Fr,variables:t,requestHeaders:{...r,...o},signal:a}),"issueDetails","query",t)},searchIssues(t,r,a){return n(o=>e.request({document:kr,variables:t,requestHeaders:{...r,...o},signal:a}),"searchIssues","query",t)},issueByNumber(t,r,a){return n(o=>e.request({document:jr,variables:t,requestHeaders:{...r,...o},signal:a}),"issueByNumber","query",t)},closeIssue(t,r,a){return n(o=>e.request({document:zr,variables:t,requestHeaders:{...r,...o},signal:a}),"closeIssue","mutation",t)},reopenIssue(t,r,a){return n(o=>e.request({document:Gr,variables:t,requestHeaders:{...r,...o},signal:a}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,a){return n(o=>e.request({document:Hr,variables:t,requestHeaders:{...r,...o},signal:a}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,a){return n(o=>e.request({document:$r,variables:t,requestHeaders:{...r,...o},signal:a}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,a){return n(o=>e.request({document:Qr,variables:t,requestHeaders:{...r,...o},signal:a}),"addIssueToProject","mutation",t)},createIssue(t,r,a){return n(o=>e.request({document:Wr,variables:t,requestHeaders:{...r,...o},signal:a}),"createIssue","mutation",t)},searchIssueMentions(t,r,a){return n(o=>e.request({document:Kr,variables:t,requestHeaders:{...r,...o},signal:a}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,a){return n(o=>e.request({document:Yr,variables:t,requestHeaders:{...r,...o},signal:a}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,a){return n(o=>e.request({document:Xr,variables:t,requestHeaders:{...r,...o},signal:a}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,a){return n(o=>e.request({document:Zr,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,a){return n(o=>e.request({document:Jr,variables:t,requestHeaders:{...r,...o},signal:a}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,a){return n(o=>e.request({document:en,variables:t,requestHeaders:{...r,...o},signal:a}),"changeProjectStatus","mutation",t)},projectDetails(t,r,a){return n(o=>e.request({document:tn,variables:t,requestHeaders:{...r,...o},signal:a}),"projectDetails","query",t)},searchPullRequests(t,r,a){return n(o=>e.request({document:an,variables:t,requestHeaders:{...r,...o},signal:a}),"searchPullRequests","query",t)},pullRequestDetails(t,r,a){return n(o=>e.request({document:rn,variables:t,requestHeaders:{...r,...o},signal:a}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,a){return n(o=>e.request({document:nn,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,a){return n(o=>e.request({document:on,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,a){return n(o=>e.request({document:sn,variables:t,requestHeaders:{...r,...o},signal:a}),"pullRequestCommits","query",t)},closePullRequest(t,r,a){return n(o=>e.request({document:un,variables:t,requestHeaders:{...r,...o},signal:a}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,a){return n(o=>e.request({document:pn,variables:t,requestHeaders:{...r,...o},signal:a}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,a){return n(o=>e.request({document:ln,variables:t,requestHeaders:{...r,...o},signal:a}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,a){return n(o=>e.request({document:cn,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,a){return n(o=>e.request({document:yn,variables:t,requestHeaders:{...r,...o},signal:a}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,a){return n(o=>e.request({document:dn,variables:t,requestHeaders:{...r,...o},signal:a}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,a){return n(o=>e.request({document:Sn,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestToProject","mutation",t)},requestReview(t,r,a){return n(o=>e.request({document:bn,variables:t,requestHeaders:{...r,...o},signal:a}),"requestReview","mutation",t)},mergePullRequest(t,r,a){return n(o=>e.request({document:In,variables:t,requestHeaders:{...r,...o},signal:a}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,a){return n(o=>e.request({document:gn,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,a){return n(o=>e.request({document:Mn,variables:t,requestHeaders:{...r,...o},signal:a}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,a){return n(o=>e.request({document:mn,variables:t,requestHeaders:{...r,...o},signal:a}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,a){return n(o=>e.request({document:Rn,variables:t,requestHeaders:{...r,...o},signal:a}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,a){return n(o=>e.request({document:An,variables:t,requestHeaders:{...r,...o},signal:a}),"createPullRequest","mutation",t)},initPullRequest(t,r,a){return n(o=>e.request({document:Pn,variables:t,requestHeaders:{...r,...o},signal:a}),"initPullRequest","mutation",t)},searchRepositories(t,r,a){return n(o=>e.request({document:En,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositories","query",t)},myLatestRepositories(t,r,a){return n(o=>e.request({document:Cn,variables:t,requestHeaders:{...r,...o},signal:a}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,a){return n(o=>e.request({document:fn,variables:t,requestHeaders:{...r,...o},signal:a}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,a){return n(o=>e.request({document:Dn,variables:t,requestHeaders:{...r,...o},signal:a}),"commentsForPullRequest","query",t)},dataForRepository(t,r,a){return n(o=>e.request({document:xn,variables:t,requestHeaders:{...r,...o},signal:a}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,a){return n(o=>e.request({document:Un,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,a){return n(o=>e.request({document:hn,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryIssues","query",t)},repositoryReleases(t,r,a){return n(o=>e.request({document:vn,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryReleases","query",t)},addStar(t,r,a){return n(o=>e.request({document:_n,variables:t,requestHeaders:{...r,...o},signal:a}),"addStar","mutation",t)},removeStar(t,r,a){return n(o=>e.request({document:Tn,variables:t,requestHeaders:{...r,...o},signal:a}),"removeStar","mutation",t)},myStarredRepositories(t,r,a){return n(o=>e.request({document:wn,variables:t,requestHeaders:{...r,...o},signal:a}),"myStarredRepositories","query",t)},getViewer(t,r,a){return n(o=>e.request({document:On,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewer","query",t)},getViewerStats(t,r,a){return n(o=>e.request({document:Bn,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,a){return n(o=>e.request({document:Ln,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewerStatsDetails","query",t)}}}var mt=null,Rt=null,na=null,Vn=(0,ta.getPreferenceValues)();function Nn({token:e,type:n}){let t=n==="personal"?`token ${e}`:`bearer ${e}`;na=e,mt=Jt(new ra.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),Rt=new ea.Octokit({auth:e})}var oa=aa.OAuthService.github({personalAccessToken:Vn.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Nn});function A(){if(!mt||!Rt)throw new Error("GitHub clients not initialized");return{github:mt,octokit:Rt,token:na}}var Me=require("@raycast/api"),Fn=Oe(require("react")),sa=require("react/jsx-runtime");function kn(e){let n=e.min||1,t=e.max||100,r=e.default||10,o=(0,Me.getPreferenceValues)()[e.name]||"",d=Number(o);return isNaN(d)||d<n||d>t?r:d}function ia(){return Math.min(kn({name:"numberOfResults",default:50}),25)}var De=require("@raycast/api"),Re=require("date-fns");var qe=require("@raycast/api");function V(e){return e?{icon:{source:e.avatarUrl??qe.Icon.Person,mask:qe.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:qe.Icon.Person,text:"Unknown"}}var S=require("@raycast/api"),yr=require("@raycast/utils");function x(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var Ne=require("node:child_process"),la=require("node:fs"),At=require("node:os"),ca=require("node:util"),F=require("@raycast/api"),ya=require("@raycast/utils");function ua(e,n){let t=(n??"").split(/\s+/).map(a=>/^(?:user|org):(.+)$/i.exec(a)?.[1]?.toLowerCase()).filter(a=>!!a);if(t.length===0)return!0;let r=e.split("/")[0]?.toLowerCase();return t.includes(r)}var da=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:F.Color.PrimaryText},shortcut:F.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:F.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:F.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:F.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:F.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:F.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:F.Color.PrimaryText}}],jn=25;async function Sa(e){let{application:n,baseClonePath:t,repositoryCloneProtocol:r}=(0,F.getPreferenceValues)(),a=`${t}/${e.name}`,o=a.replace(/^~/,(0,At.homedir)()),d=n?["-a",n.path,o]:[o],u=await(0,F.showToast)({title:`Opening ${e.name}`,message:`at ${a}`,style:F.Toast.Style.Animated});if(!(0,la.existsSync)(a.replace("~",(0,At.homedir)())))try{(0,Ne.execFileSync)("git",Fe(e.nameWithOwner,r),{cwd:t})}catch(i){u.style=F.Toast.Style.Failure,u.title="Error while cloning the repository",u.message=x(i),console.error(i);return}try{(0,Ne.execFileSync)("open",d)}catch(i){u.style=F.Toast.Style.Failure,u.title="Error while opening the repository",u.message=x(i),console.error(i);return}u.title="Code editor launched!",u.style=F.Toast.Style.Success}function ba(e,n){let[t,r]=(0,ya.useCachedState)("history",[]);function a(i){let p=[i,...t?.filter(c=>c.id!==i.id)??[]].slice(0,jn);r(p)}function o(i){r(p=>(p??[]).map(c=>c.id===i.id?{...c,viewerHasStarred:i.viewerHasStarred,stargazerCount:i.stargazerCount}:c))}function d(i){r(p=>(p??[]).filter(c=>c.id!==i.id))}let u=t;return e&&(u=u.filter(i=>i.nameWithOwner.toLowerCase().includes(e.toLowerCase()))),n&&(u=u.filter(i=>ua(i.nameWithOwner,n))),{data:u,visitRepository:a,updateRepository:o,removeRepository:d}}var zn=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Et=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Gn=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],jo=zn[0].value,Ia=Et[0].value,zo=Gn[0].value,ga=["https","ssh"],Ma={https:"HTTPS",ssh:"SSH"},Ye=["git","gh"],Xe={git:"Git",gh:"GitHub CLI"},ma=(e,n,t)=>{let r=t?.gitFlags?.join(" ")??"",a=(t?.targetDir??"").replace(/"/g,'\\"'),o=et(e,n),d=`git clone ${r} ${o}`;return a&&(d+=` "${a}"`),d},Fe=(e,n,t)=>{let r=t?.gitFlags??[],a=t?.targetDir??"",o=["clone",...r,et(e,n)];return a&&o.push(a),o},Ze=(e,n)=>{let t=n?.gitFlags??[],r=n?.targetDir??"",a=["repo","clone",e];return r&&a.push(r),t.length>0&&a.push("--",...t),a},Pt=(0,ca.promisify)(Ne.execFile),Hn=["/gh","\\gh","/gh.exe","\\gh.exe"],Ve="\x1B",pa="\x07",$n=new RegExp(`${Ve}][^${pa}${Ve}]*(?:${pa}|${Ve}\\\\)`,"g"),Qn=new RegExp(`${Ve}\\[[0-9;?]*[A-Za-z]`,"g"),Wn=new RegExp(`${Ve}\\([0-9A-Za-z]`,"g");function Kn(e){let n=e.replace($n,"").replace(Qn,"").replace(Wn,"");for(let t of n.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&Hn.some(a=>r.endsWith(a)))return r}}async function Yn(){let e=process.env.SHELL;if(e)for(let n of["-l","-i"])try{let{stdout:t}=await Pt(e,[n,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=Kn(t.toString());if(r)return r}catch{}return"gh"}async function Je(){let e=await Yn();try{await Pt(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Pt(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var et=(e,n)=>n==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function Ra(e,n,t=""){if(!n)return e;let r=m=>m.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//,"https://github.com/$1/$2/blob/"),a=n.slice(0,n.lastIndexOf("/")+1),o=t?n.slice(0,n.length-t.length):a,d=r(a),u=r(o),i=m=>/^[a-z][a-z0-9+.-]*:/i.test(m)||m.startsWith("//")||m.startsWith("#"),p=(m,R,D)=>{let E=m.trim();if(!E||i(E))return m;try{return E.startsWith("/")?new URL(E.replace(/^\/+/,""),D).toString():new URL(E,R).toString()}catch{return m}},c="((?:\\([^)]*\\)|[^()\\s])+)([^)]*)",y=new RegExp(`!\\[([^\\]]*)\\]\\(${c}\\)`,"g"),I=new RegExp(`(?<!!)\\[([^\\]]+)\\]\\(${c}\\)`,"g");return e.replace(y,(m,R,D,E)=>`![${R}](${p(D,a,o)}${E})`).replace(I,(m,R,D,E)=>`[${R}](${p(D,d,u)}${E})`).replace(/(<img[^>]+src=["'])([^"']+)(["'])/gi,(m,R,D,E)=>`${R}${p(D,a,o)}${E}`).replace(/(<a[^>]+href=["'])([^"']+)(["'])/gi,(m,R,D,E)=>`${R}${p(D,d,u)}${E}`)}var Aa=require("child_process"),Pa=Oe(require("path")),Ea=require("util"),O=require("@raycast/api"),se=require("@raycast/utils"),Ca=require("react");var G=require("react/jsx-runtime");function Ct({repository:e}){let{octokit:n}=A(),{application:t,baseClonePath:r,repositoryCloneProtocol:a}=(0,O.getPreferenceValues)(),{data:o,isLoading:d}=(0,se.useCachedPromise)(async y=>(await n.repos.listBranches({owner:y.owner.login,repo:y.name})).data.map(m=>m.name),[e]),{itemProps:u,handleSubmit:i,setValue:p,values:c}=(0,se.useForm)({initialValues:{clonePath:r?[r]:[],cloneProtocol:a,cloneTool:"git"},async onSubmit(y){let I=e.name,m=Pa.default.join(y.clonePath[0],I);await(0,O.showToast)({title:`Cloning ${e.nameWithOwner} to ${m}`,style:O.Toast.Style.Animated});let R=y.branch?["-b",y.branch]:[],D=(0,Ea.promisify)(Aa.execFile),E="gh";if(y.cloneTool==="gh"){let g=await Je();if(!g.available){g.reason==="not-installed"?await(0,se.showFailureToast)(void 0,{title:"GitHub CLI is not installed",message:"Install it with `brew install gh` or visit https://cli.github.com, then try again."}):await(0,se.showFailureToast)(void 0,{title:"GitHub CLI is not authenticated",message:"Run `gh auth login` in your terminal to authenticate, then try again."});return}E=g.executable}try{y.cloneTool==="gh"?await D(E,Ze(e.nameWithOwner,{gitFlags:R,targetDir:m})):await D("git",Fe(e.nameWithOwner,y.cloneProtocol,{gitFlags:R,targetDir:m})),await(0,O.showToast)({style:O.Toast.Style.Success,title:"Repository cloned successfully",primaryAction:{title:"Open Repository",async onAction(){await D("open",t?["-a",t.path,m]:[m]),await(0,O.closeMainWindow)()}}})}catch(g){if(g instanceof Error&&g.message.includes("Repository not found")){await(0,se.showFailureToast)(g,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS."});return}if(g instanceof Error&&g.message.includes("already exists")){await(0,se.showFailureToast)(g,{title:"The repository already exists",message:"Please choose a different directory to clone the repository."});return}await(0,se.showFailureToast)(g,{title:"Failed cloning repository"})}}});return(0,Ca.useEffect)(()=>{let y=o?.find(m=>m==="main"),I=o?.find(m=>m==="master");(y||I)&&p("branch",y??I??"")},[o]),(0,G.jsxs)(O.Form,{isLoading:d,navigationTitle:`Clone ${e.nameWithOwner}`,actions:(0,G.jsx)(O.ActionPanel,{children:(0,G.jsx)(O.Action.SubmitForm,{title:"Clone and Open Repository",onSubmit:i})}),children:[(0,G.jsx)(O.Form.Dropdown,{...u.cloneTool,title:"Clone Tool",children:Ye.map(y=>(0,G.jsx)(O.Form.Dropdown.Item,{value:y,title:Xe[y]},y))}),(0,G.jsx)(O.Form.Description,{title:"Clone Location",text:r?`Starts at your Default Clone Path (${r}). Choose another directory to override it for this clone.`:"Choose the directory where the repository should be cloned. Set a Default Clone Path in extension preferences to reuse a directory."}),(0,G.jsx)(O.Form.FilePicker,{...u.clonePath,title:"Clone Path",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,G.jsx)(O.Form.Dropdown,{...u.branch,title:"Branch Name",children:o?.map(y=>(0,G.jsx)(O.Form.Dropdown.Item,{value:y,title:y},y))}),c.cloneTool==="gh"?(0,G.jsx)(O.Form.Description,{title:"Authentication",text:"Cloning uses your existing GitHub CLI (gh) authentication and git protocol configuration. Run `gh auth login` in your terminal if you are not authenticated."}):(0,G.jsx)(G.Fragment,{children:(0,G.jsx)(O.Form.Dropdown,{...u.cloneProtocol,title:"Repository Clone Protocol",storeValue:!0,children:ga.map(y=>(0,G.jsx)(O.Form.Dropdown.Item,{value:y,title:Ma[y]},y))})})]})}var tt=require("fs"),ft=Oe(require("path")),k=require("@raycast/api"),ve=require("@raycast/utils"),fa=require("react");var Se=require("react/jsx-runtime");function Dt({repository:e}){let{octokit:n,token:t}=A(),{data:r,isLoading:a}=(0,ve.useCachedPromise)(async i=>(await n.repos.listBranches({owner:i.owner.login,repo:i.name})).data.map(c=>c.name),[e]),{itemProps:o,handleSubmit:d,setValue:u}=(0,ve.useForm)({async onSubmit(i){let p=e.url+"/archive/refs/heads/"+i.branch+".zip";await(0,k.showToast)({title:`Downloading ${e.nameWithOwner}`,style:k.Toast.Style.Animated});try{let c;if(e.isPrivate&&t){let g=`https://api.github.com/repos/${e.owner.login}/${e.name}/zipball/${i.branch}`;c=await fetch(g,{headers:{Authorization:`token ${t}`,Accept:"application/vnd.github.v3+json"},redirect:"follow"})}else c=await fetch(p);if(!c.ok)throw new Error(`HTTP error! status: ${c.status}`);let I=await(await c.blob()).arrayBuffer(),m=new Uint8Array(I),R=`${e.name}-${i.branch.replaceAll("/","-")}.zip`,D=ft.default.join(i.downloadPath[0],R),E=1;for(;(0,tt.existsSync)(D);)R=`${`${e.name}-${i.branch.replaceAll("/","-")}`} (${E}).zip`,D=ft.default.join(i.downloadPath[0],R),E++;(0,tt.writeFileSync)(D,m),await(0,k.showToast)({style:k.Toast.Style.Success,title:"Downloaded repository successfully",message:e.name,primaryAction:{title:"Show in Finder",async onAction(){await(0,k.showInFinder)(D)}}})}catch(c){await(0,ve.showFailureToast)(c,{title:"Failed downloading repository",message:c instanceof Error?c.message:"Unknown error"});return}},validation:{downloadPath:i=>{if(!i||i.length===0)return"Please select a download path"},branch:i=>{if(!i||i.trim()==="")return"Please select a branch"}}});return(0,fa.useEffect)(()=>{let i=r?.find(c=>c==="main"),p=r?.find(c=>c==="master");(i||p)&&u("branch",i??p??"")},[r]),(0,Se.jsxs)(k.Form,{isLoading:a,navigationTitle:`Download ${e.nameWithOwner} as ZIP`,actions:(0,Se.jsx)(k.ActionPanel,{children:(0,Se.jsx)(k.Action.SubmitForm,{title:"Download ZIP",onSubmit:d})}),children:[(0,Se.jsx)(k.Form.Description,{title:"ZIP Download",text:"Downloads a branch as a ZIP archive. To create a Git clone, use 'Clone with Options' instead."}),(0,Se.jsx)(k.Form.FilePicker,{...o.downloadPath,title:"ZIP Save Location",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Se.jsx)(k.Form.Dropdown,{...o.branch,title:"Branch Name",children:r?.map(i=>(0,Se.jsx)(k.Form.Dropdown.Item,{value:i,title:i},i))})]})}var H=require("@raycast/api"),ot=require("@raycast/utils"),ht=require("react");var h=require("@raycast/api"),Da=require("lodash");function at(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}function xa(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let n=e;throw new Error(`Unknown merge method: ${n}`)}}}function ke(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:h.Color.Purple},text:"Merged",color:h.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:h.Color.Red},text:"Closed",color:h.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:h.Color.SecondaryText},text:"Draft",color:h.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:h.Color.Orange},text:"In Merge Queue",color:h.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:h.Color.Green},text:"Open",color:h.Color.Green}}function rt(e){return V(e.author)}function Ua(e){let n=e.reviewRequests?.nodes?.map(r=>{let a=r?.requestedReviewer;if(a){let o;"userName"in a&&(o=a.userName),"teamName"in a&&(o=a.teamName);let d;"githubUsername"in a&&(d=a.githubUsername);let u;return"userAvatarURL"in a&&(u=a.userAvatarURL),"teamAvatarURL"in a&&(u=a.teamAvatarURL),{id:"id"in a?a.id:"",...V({name:o,login:d,avatarUrl:u})}}}),t=(0,Da.uniqBy)(e.reviews?.nodes?.map(r=>({id:r?.author?.id,...V(r?.author)})),"id");return[...n??[],...t??[]]}function ha(e){let n=e.comments.totalCount,t=e.reviews?.nodes?.reduce((a,o)=>a+(o?.bodyText===""?0:1),0)??0,r=e.reviewThreads.nodes?.map(a=>a?.comments.totalCount??0).reduce((a,o)=>a+o,0)??0;return n+t+r}function nt(e){let n=at(e);return n?{icon:h.Icon[n.icon],tooltip:`Checks: ${n.text}`}:null}function va(e){switch(e){case"added":return{icon:{source:h.Icon.PlusCircle,tintColor:h.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:h.Icon.MinusCircle,tintColor:h.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:h.Icon.ArrowRight,tintColor:h.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:h.Icon.CopyClipboard,tintColor:h.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:h.Icon.Circle,tintColor:h.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:h.Icon.Pencil,tintColor:h.Color.Orange},tooltip:"Changed"};default:return{icon:{source:h.Icon.Pencil,tintColor:h.Color.Orange},tooltip:"Modified"}}}var xt=400;function _a(e){let n=e.split(`
`);return n.length<=xt?{patch:e,remainingLines:0}:{patch:n.slice(0,xt).join(`
`),remainingLines:n.length-xt}}function Ta(e){switch(e){case"REVIEW_REQUIRED":return{icon:{source:h.Icon.Eye,tintColor:h.Color.Yellow},tooltip:"Review required"};case"CHANGES_REQUESTED":return{icon:{source:h.Icon.Pencil,tintColor:h.Color.Orange},tooltip:"Changes requested"};case"APPROVED":return{icon:{source:h.Icon.CheckCircle,tintColor:h.Color.Green},tooltip:"Approved"};default:return null}}var wa=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Oa="sort:updated-desc";function ue(e){return[...new Map(e.map(n=>[n.id,n])).values()]}function Ba(e){return e?.filter(n=>typeof n=="object"&&n!==null&&"id"in n)??[]}function J(e,n,{suffix:t="s",withNumber:r=!1}={}){let a=`${n}${e!==1?t:""}`;return r?`${e} ${a}`:a}var pe=require("date-fns"),Ut=[{title:"Latest Activity",value:"sort:latest"},{title:"Date Created",value:"sort:date_created"},{title:"Top: Past Day",value:"sort:top created:>=1d"},{title:"Top: Past Week",value:"sort:top created:>=1w"},{title:"Top: Past Month",value:"sort:top created:>=1m"},{title:"Top: Past Year",value:"sort:top created:>=1y"},{title:"Top: All",value:"sort:top"}],La=Ut[0].value,qa=e=>{let n=new Date,t,r=e.match(/sort:top created:>=(\d+)([dwmy])/);if(!r)return e;let a=parseInt(r[1],10);switch(r[2]){case"d":t=(0,pe.subDays)(n,a);break;case"w":t=(0,pe.subWeeks)(n,a);break;case"m":t=(0,pe.subMonths)(n,a);break;case"y":t=(0,pe.subYears)(n,a);break;default:throw new Error("Unsupported time unit")}return`sort:top created:>=${(0,pe.format)(t,"yyyy-MM-dd")}`};var X=require("@raycast/api"),Na=require("date-fns");var K=require("@raycast/api"),le=require("react/jsx-runtime"),me=({sortQuery:e,setSortQuery:n,data:t})=>n?(0,le.jsxs)(K.ActionPanel.Submenu,{title:"Sort by",icon:K.Icon.ArrowUp,shortcut:K.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,le.jsx)(Va,{title:r,value:a,sortQuery:e??"",setSortQuery:n},a||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,le.jsx)(K.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,le.jsx)(Va,{title:r,value:a,sortQuery:e??"",setSortQuery:n},a))})]}):(0,le.jsx)(le.Fragment,{}),Va=({title:e,value:n,sortQuery:t,setSortQuery:r})=>(0,le.jsx)(K.Action,{title:e,icon:t===n?{source:K.Icon.CheckCircle,tintColor:K.Color.Green}:K.Icon.Circle,onAction:()=>r(n)});var Pe=require("react/jsx-runtime");function Zn(e){let n=e.category?.name?`Category: ${e.category?.name}`:"Unknown",t=e.category?.emojiHTML;if(!t)return{value:{source:e.repository?.owner?.avatarUrl},tooltip:n};let a=(()=>{let o=/fallback-src="(.*)"/,d=t.match(o);if(d)return d[1]})();return a&&{value:{source:a},tooltip:n}}function Fa(e){let n=e.discussion,t=V(n.author);return(0,Pe.jsx)(X.List.Item,{icon:Zn(n),title:n.title,subtitle:n.repository?.nameWithOwner,accessories:[{icon:n.answer?{source:X.Icon.Checkmark,tintColor:X.Color.Green}:void 0,tooltip:n.answer?"Answered":void 0},{icon:X.Icon.ArrowUp,text:`${n.upvoteCount}`,tooltip:`${n.upvoteCount} Upvotes`},{text:n.comments?`${n.comments.totalCount}`:void 0,icon:n.comments?X.Icon.SpeechBubble:void 0,tooltip:n.comments?`Comments: ${n.comments.totalCount}`:void 0},...n.publishedAt?[{date:new Date(n.publishedAt),tooltip:(0,Na.format)(new Date(n.publishedAt),"EEEE d MMMM yyyy 'at' HH:mm")}]:[],{icon:t.icon,tooltip:t.text}],actions:(0,Pe.jsxs)(X.ActionPanel,{children:[(0,Pe.jsx)(X.Action.OpenInBrowser,{url:n.url}),(0,Pe.jsx)(X.ActionPanel.Section,{children:(0,Pe.jsx)(me,{data:Ut,...e})})]})})}var ee=require("react/jsx-runtime"),Jn=20;function eo(e){return(0,ee.jsxs)(H.List.Dropdown,{tooltip:"Filter",value:e.value,onChange:e.onChange,children:[(0,ee.jsx)(H.List.Dropdown.Item,{value:"",title:"All",icon:H.Icon.SpeechBubble}),(0,ee.jsx)(H.List.Dropdown.Item,{value:"answered",title:"Answered",icon:{source:H.Icon.Checkmark,tintColor:H.Color.Green}}),(0,ee.jsx)(H.List.Dropdown.Item,{value:"unanswered",title:"Unanswered",icon:H.Icon.Circle}),(0,ee.jsx)(H.List.Dropdown.Item,{value:"locked",title:"Locked",icon:H.Icon.Lock}),(0,ee.jsx)(H.List.Dropdown.Item,{value:"unlocked",title:"Unlocked",icon:H.Icon.LockUnlocked})]})}function ka(e){let{github:n}=A(),[t,r]=(0,ht.useState)(""),[a,o]=(0,ht.useState)(""),[d,u]=(0,ot.useCachedState)("sort-query",La,{cacheNamespace:"github-repo-discussion"}),i=a.length>0?`is:${a}`:"",p=e.repository&&e.repository.length>0?`repo:${e.repository}`:"",{data:c,isLoading:y,pagination:I}=(0,ot.useCachedPromise)((R,D,E)=>async g=>{let U=await n.searchDiscussions({query:`${p} ${D} ${qa(E)} ${R}`.replace(/\s+/g," ").trim(),numberOfItems:Jn,after:g.page>0?g.cursor:void 0});return{data:U.searchDiscussions.nodes?.map(C=>C)??[],hasMore:U.searchDiscussions.pageInfo.hasNextPage,cursor:U.searchDiscussions.pageInfo.endCursor??void 0}},[t,i,d]),m=ue(c??[]);return(0,ee.jsx)(H.List,{isLoading:y,onSearchTextChange:r,navigationTitle:e.repository,throttle:!0,pagination:I,searchBarAccessory:(0,ee.jsx)(eo,{value:a,onChange:o}),children:(0,ee.jsx)(H.List.Section,{title:"Discussions",subtitle:`${m.length}`,children:m.map(R=>(0,ee.jsx)(Fa,{discussion:R,sortQuery:d,setSortQuery:u},R.id))})})}var ne=require("@raycast/api"),Ge=require("@raycast/utils"),Ya=require("react");var be=require("@raycast/api");function it(e){return e.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:be.Color.SecondaryText},text:"Closed as not planned",color:be.Color.Purple}:e.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:be.Color.Purple},text:"Closed as completed",color:be.Color.Purple}:e.closed?{icon:{source:"issue-closed.svg",tintColor:be.Color.Purple},text:"Closed",color:be.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:be.Color.Green},text:"Open",color:be.Color.Green}}function st(e){return V(e.author)}var ja=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],za="sort:updated-desc",to=/\brepo:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\b/i,ao=/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/issues\/|#)(\d+)\b/i,ro=/\b(?:repo|author|assignee|mentions|commenter|involves|team|label|milestone|project|status|head|base|language|is|type|state|user|org|sort|archived|no|review|draft|created|updated|closed|linked|in|comments|interactions|reactions):[^\s]+/gi;function Ga(e,n){let t=e.match(ao);if(t)return{owner:t[1],name:t[2],issueNumber:Number.parseInt(t[3],10)};let r=e.match(to),a=n?.replace(/^repo:/,""),o=r?`${r[1]}/${r[2]}`:a?.includes("/")?a:null;if(!o)return null;let u=e.replace(ro," ").replace(/\s+/g," ").trim().match(/^#?(\d+)$/)??e.match(/(?:^|\s)#(\d+)(?:\s|$)/);if(!u)return null;let[i,p]=o.split("/");return!i||!p?null:{owner:i,name:p,issueNumber:Number.parseInt(u[1],10)}}function Ha(e){return e.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim()}var Ie=require("@raycast/api"),Ka=require("date-fns");var l=require("@raycast/api"),ut=require("@raycast/utils"),pt=require("react");var $a=require("@raycast/utils");function Ee(){let{github:e}=A(),{data:n}=(0,$a.useCachedPromise)(async()=>(await e.getViewer()).viewer);return n}var f=require("react/jsx-runtime");function je({issue:e,mutateList:n,mutateDetail:t,children:r,setSortQuery:a,sortQuery:o}){let{github:d}=A(),u=Ee();async function i(){n&&await n(),t&&await t()}async function p(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Reopening issue #${e.number}`}),await d.reopenIssue({nodeId:e.id}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} is now open`})}catch(C){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed reopening issue",message:x(C)})}}async function c(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Closing issue #${e.number} as completed`}),await d.closeIssue({nodeId:e.id,stateReason:"COMPLETED"}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} closed as completed`})}catch(C){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed closing issue as completed",message:x(C)})}}async function y(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Closing issue #${e.number} as not planned`}),await d.closeIssue({nodeId:e.id,stateReason:"NOT_PLANNED"}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} closed as not planned`})}catch(C){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed closing issue as not planned",message:x(C)})}}async function I(C){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Assigning to me"});let B=e.assignees.nodes?.filter(_=>!!_).map(_=>_?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:[...B,C]}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Assigned to me"})}catch(B){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed assigning to me",message:x(B)})}}async function m(C){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Un-assigning from me"});let B=e.assignees.nodes?.filter(_=>!!_).map(_=>_?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:B?.filter(_=>_!==C)}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Un-assigned from me"})}catch(B){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed un-assigning from me",message:x(B)})}}async function R(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Creating branch for issue #${e.number}`});let C=e.repository.defaultBranchRef?.target?.oid;if(!C)throw new Error("Repository default branch commit SHA is unavailable");let _=(await d.createLinkedBranch({input:{issueId:e.id,oid:C}})).createLinkedBranch?.linkedBranch?.ref?.name;await i(),_&&await(0,l.showToast)({style:l.Toast.Style.Success,title:`${_} is created`,primaryAction:{title:"Copy Branch Name",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(_)}})}catch(C){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed creating a branch",message:x(C)})}}async function D(C,B){if(await(0,l.confirmAlert)({icon:l.Icon.Trash,title:"Delete the branch",message:`${B} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:l.Alert.ActionStyle.Destructive}}))try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Deleting a branch"}),await d.deleteLinkedBranch({input:{linkedBranchId:C}}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Deleted the branch"})}catch(_){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed deleting the branch",message:x(_)})}}let E=V(u),g=e.assignees.nodes?.some(C=>C?.isViewer),U=e.linkedBranches?.nodes?.length?e.linkedBranches.nodes[0]:null;return(0,f.jsxs)(l.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[r,(0,f.jsx)(l.Action.OpenInBrowser,{url:e.url}),(0,f.jsxs)(l.ActionPanel.Section,{children:[u?(0,f.jsx)(l.Action,{title:g?"Unassign from Me":"Assign to Me",icon:E.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>g?m(u.id):I(u.id)}):null,(0,f.jsx)(no,{issue:e,mutate:i}),(0,f.jsx)(oo,{issue:e,mutate:i}),U?null:(0,f.jsx)(l.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>R()}),(0,f.jsx)(io,{issue:e,mutate:i})]}),(0,f.jsx)(l.ActionPanel.Section,{children:e.closed?(0,f.jsx)(l.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:l.Color.Green},onAction:p}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(l.Action,{title:"Close Issue as Completed",style:l.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:l.Color.Red},onAction:c}),(0,f.jsx)(l.Action,{title:"Close Issue as Not Planned",style:l.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:l.Color.Red},onAction:y}),U?(0,f.jsx)(l.Action,{title:"Delete Issue Branch",style:l.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:l.Color.Red},onAction:()=>D(U?.id||"",U.ref?.name??"")}):null]})}),(0,f.jsxs)(l.ActionPanel.Section,{children:[(0,f.jsx)(l.Action.CopyToClipboard,{content:e.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,f.jsx)(l.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,f.jsx)(l.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,f.jsx)(l.Action.CopyToClipboard,{content:`[${e.title}](${e.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),U?.ref?.name?(0,f.jsx)(l.Action.CopyToClipboard,{content:U.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,f.jsxs)(l.ActionPanel.Section,{children:[(0,f.jsx)(me,{data:ja,sortQuery:o,setSortQuery:a}),(0,f.jsx)(l.Action,{icon:l.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:l.Keyboard.Shortcut.Common.Refresh})]})]})}function no({issue:e,mutate:n}){let{github:t}=A(),[r,a]=(0,pt.useState)(!1),{data:o,isLoading:d}=(0,ut.useCachedPromise)(async i=>t.repositoryCollaboratorsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:r});async function u({id:i,text:p}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Adding assignee",message:p});let c=o?.repository?.issue?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changeIssueAssignees({issueId:e.id,assigneeIds:[...c,i]}),await n(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Added assignee",message:p})}catch(c){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed adding assignee",message:x(c)})}}return(0,f.jsx)(l.ActionPanel.Submenu,{title:"Add Assignee",icon:l.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:d?(0,f.jsx)(l.Action,{title:"Loading\u2026"}):o?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let p=V(i);return(0,f.jsx)(l.Action,{title:p.text,icon:p.icon,onAction:()=>u({id:i.id,text:p.text})},i.id)})})}function oo({issue:e,mutate:n}){let{github:t}=A(),[r,a]=(0,pt.useState)(!1),{data:o,isLoading:d}=(0,ut.useCachedPromise)(async i=>t.repositoryProjectsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:r});async function u({id:i,text:p}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Adding to project",message:p}),await t.addIssueToProject({issueId:e.id,projectId:i}),await n(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Added to project",message:p})}catch(c){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed adding to project",message:x(c)})}}return(0,f.jsx)(l.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:d?(0,f.jsx)(l.Action,{title:"Loading\u2026"}):o?.repository?.projectsV2.nodes?.map(i=>i?(0,f.jsx)(l.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function io({issue:e,mutate:n}){let{github:t}=A(),[r,a]=(0,pt.useState)(!1),{data:o,isLoading:d}=(0,ut.useCachedPromise)(async p=>t.milestonesForRepository({owner:p.repository.owner.login,name:p.repository.name}),[e],{execute:r});async function u(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Removing milestone"}),await t.changeIssueMilestone({issueId:e.id,milestoneId:null}),await n(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Removed milestone"})}catch(p){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed removing milestone",message:x(p)})}}async function i({id:p,text:c}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Setting milestone",message:c}),await t.changeIssueMilestone({issueId:e.id,milestoneId:p}),await n(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Milestone set",message:c})}catch(y){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed setting milestone",message:x(y)})}}return(0,f.jsx)(l.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:d?(0,f.jsx)(l.Action,{title:"Loading\u2026"}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(l.Action,{title:"No Milestone",onAction:()=>u()}),o?.repository?.milestones?.nodes?.map(p=>p?(0,f.jsx)(l.Action,{title:p.title,onAction:()=>i({id:p.id,text:p.title}),autoFocus:e.milestone?.id===p.id},p.id):null)]})})}var j=require("@raycast/api"),Qa=require("@raycast/utils"),Wa=require("date-fns");var z=require("react/jsx-runtime");function vt({initialIssue:e,mutateList:n}){let{github:t}=A(),r=Ee(),{data:a,isLoading:o,mutate:d}=(0,Qa.useCachedPromise)(async y=>(await t.issueDetails({nodeId:y})).node,[e.id],{initialData:e}),u=`# ${a.title}`;a?.body&&(u+=`

${a.body}`);let i=it(a),p=st(a),c=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,z.jsx)(j.Detail,{isLoading:o,markdown:u,navigationTitle:`#${a.number}`,metadata:(0,z.jsxs)(j.Detail.Metadata,{children:[(0,z.jsx)(j.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,z.jsx)(j.Detail.Metadata.TagList,{title:"Status",children:(0,z.jsx)(j.Detail.Metadata.TagList.Item,{...i})}),c?(0,z.jsx)(j.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:j.Color.PrimaryText},text:c}):null,a.updatedAt?(0,z.jsx)(j.Detail.Metadata.Label,{title:"Updated",text:(0,Wa.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,z.jsx)(j.Detail.Metadata.Label,{title:"Author",...p}),a.assignees&&a.assignees.totalCount>0?(0,z.jsx)(j.Detail.Metadata.TagList,{title:J(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(y=>{if(!y)return null;let I=V(y);return(0,z.jsx)(j.Detail.Metadata.TagList.Item,{...I},y.id)})}):null,a.labels&&a.labels.totalCount>0?(0,z.jsx)(j.Detail.Metadata.TagList,{title:J(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(y=>y?(0,z.jsx)(j.Detail.Metadata.TagList.Item,{text:y.name,color:y.color},y.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,z.jsx)(j.Detail.Metadata.TagList,{title:J(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(y=>y?(0,z.jsx)(j.Detail.Metadata.TagList.Item,{text:y.title},y.id):null)}):null,a.milestone?(0,z.jsx)(j.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,z.jsx)(je,{issue:a,viewer:r,mutateList:n,mutateDetail:d})})}var ze=require("react/jsx-runtime");function _t({issue:e,viewer:n,mutateList:t,sortQuery:r,setSortQuery:a}){let o=new Date(e.updatedAt),d=st(e),u=it(e),i=[{date:o,tooltip:`Updated: ${(0,Ka.format)(o,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:d.icon,tooltip:`Author: ${d.text}`}];e.comments.totalCount>0&&i.unshift({text:`${e.comments.totalCount}`,icon:Ie.Icon.Bubble}),e.linkedBranches?.nodes?.length&&i.unshift({icon:{source:"branch.svg",tintColor:Ie.Color.SecondaryText},tooltip:e.linkedBranches.nodes[0]?.ref?.name});let p=[`${e.number}`];return e.author?.login&&p.push(e.author.login),(0,ze.jsx)(Ie.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:u.icon,tooltip:`Status: ${u.text}`},keywords:p,accessories:i,actions:(0,ze.jsx)(je,{issue:e,mutateList:t,viewer:n,sortQuery:r,setSortQuery:a,children:(0,ze.jsx)(Ie.Action.Push,{title:"Show Details",icon:Ie.Icon.Sidebar,target:(0,ze.jsx)(vt,{initialIssue:e,viewer:n,mutateList:t})})})},e.id)}var ce=require("react/jsx-runtime"),so=20;function uo(e){return(0,ce.jsxs)(ne.List.Dropdown,{tooltip:"Status",value:e.value,onChange:n=>e.onChange(n),children:[(0,ce.jsx)(ne.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"issue-open.svg",tintColor:ne.Color.Green}}),(0,ce.jsx)(ne.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"issue-closed.svg",tintColor:ne.Color.Purple}}),(0,ce.jsx)(ne.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"issue-open.svg",tintColor:ne.Color.PrimaryText}})]})}function Xa(e){let{github:n}=A(),[t,r]=(0,Ya.useState)(""),[a,o]=(0,Ge.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-issue"}),[d,u]=(0,Ge.useCachedState)("sort-query",za,{cacheNamespace:"github-repo-issue"}),i=e.repo&&e.repo.length>0?`repo:${e.repo}`:"",{data:p,isLoading:c,mutate:y,pagination:I}=(0,Ge.useCachedPromise)((R,D,E)=>async g=>{let U=E==="all"?"":`is:${E}`,C=Ga(R,e.repo);if(C&&g.page===0)try{let Ue=(await n.issueByNumber(C)).repository?.issue,he=E==="all"||(E==="closed"?Ue?.closed:!Ue?.closed);if(Ue&&he)return{data:[Ue],hasMore:!1}}catch{}let B=await n.searchIssues({query:`is:issue ${U} ${D} ${i} ${Ha(R)}`.replace(/\s+/g," ").trim(),numberOfItems:so,after:g.page>0?g.cursor:void 0});return{data:B.search.nodes?.map(_=>_)??[],hasMore:B.search.pageInfo.hasNextPage,cursor:B.search.pageInfo.endCursor??void 0}},[t,d,a]),m=ue(p??[]);return(0,ce.jsx)(ne.List,{isLoading:c,onSearchTextChange:r,navigationTitle:e.repo,searchBarPlaceholder:"Filter by title or #123",throttle:!0,pagination:I,searchBarAccessory:(0,ce.jsx)(uo,{value:a,onChange:o}),children:(0,ce.jsx)(ne.List.Section,{title:"Issues",subtitle:`${m.length}`,children:m.map(R=>(0,ce.jsx)(_t,{issue:R,mutateList:y,sortQuery:d,setSortQuery:u},R.id))})})}var W=require("@raycast/api"),Qe=require("@raycast/utils"),sr=require("react");var Z=require("@raycast/api"),Vt=require("date-fns"),ir=require("react");var s=require("@raycast/api"),Te=require("@raycast/utils"),_e=require("react");var q=require("@raycast/api"),lt=require("@raycast/utils");var ye=require("react/jsx-runtime");function Tt({pullRequest:e,mutate:n}){let{github:t}=A(),{pop:r}=(0,q.useNavigation)(),{handleSubmit:a,itemProps:o}=(0,lt.useForm)({async onSubmit(d){try{await(0,q.showToast)({style:q.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:d.comment,event:d.event}),await n(),r(),await(0,q.showToast)({style:q.Toast.Style.Success,title:"Review added"})}catch(u){await(0,q.showToast)({style:q.Toast.Style.Failure,title:"Failed to add review",message:x(u)})}},validation:{comment:lt.FormValidation.Required}});return(0,ye.jsxs)(q.Form,{actions:(0,ye.jsx)(q.ActionPanel,{children:(0,ye.jsx)(q.Action.SubmitForm,{title:"Submit",icon:q.Icon.Plus,onSubmit:a})}),children:[(0,ye.jsx)(q.Form.TextArea,{...o.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,ye.jsxs)(q.Form.Dropdown,{...o.event,title:"Review Type",children:[(0,ye.jsx)(q.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,ye.jsx)(q.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,ye.jsx)(q.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var Za=require("node:child_process"),wt=require("node:fs"),Ja=Oe(require("node:path")),er=require("node:util"),v=require("@raycast/api"),Ce=require("@raycast/utils");var ge=require("react/jsx-runtime");function ct(e){return{title:"Copy Error",onAction:()=>v.Clipboard.copy(e)}}function Ot({pullRequest:e}){let{repositoryCloneProtocol:n}=(0,v.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,Ce.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(a){let o=e.repository.name,d=e.repository.nameWithOwner,u=Ja.default.join(a.clonePath[0],o),i=(0,er.promisify)(Za.execFile);try{await(0,v.showToast)({title:`Checking out PR #${e.number}`,style:v.Toast.Style.Animated});let p;if(a.checkoutTool==="gh"){let c=await Je();if(!c.available){let y=c.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,Ce.showFailureToast)(y,{title:c.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:ct(y)});return}(0,wt.existsSync)(u)||(await(0,v.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:v.Toast.Style.Animated}),await i(c.executable,Ze(d,{targetDir:u}))),await(0,v.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:v.Toast.Style.Animated}),await i(c.executable,["pr","checkout",String(e.number),"--repo",d],{cwd:u}),p=`Checked out PR #${e.number} in ${o}`}else{(0,wt.existsSync)(u)||(await(0,v.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:v.Toast.Style.Animated}),await i("git",Fe(d,n,{targetDir:u}))),await(0,v.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:v.Toast.Style.Animated});let c=et(d,n);await i("git",["fetch",c,`refs/pull/${e.number}/head`],{cwd:u}),await i("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),p=`Checked out PR #${e.number} (detached HEAD)`}await(0,v.open)(u),await(0,v.popToRoot)(),await(0,v.showHUD)(p)}catch(p){let c=p instanceof Error?p.message:String(p);if(c.includes("Repository not found")){await(0,Ce.showFailureToast)(p,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:ct(c)});return}if(c.includes("already exists")){await(0,Ce.showFailureToast)(p,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:ct(c)});return}await(0,Ce.showFailureToast)(p,{title:"Failed checking out pull request",primaryAction:ct(c)})}}});return(0,ge.jsxs)(v.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,ge.jsx)(v.ActionPanel,{children:(0,ge.jsx)(v.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,ge.jsx)(v.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,ge.jsx)(v.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,ge.jsx)(v.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:Ye.map(a=>(0,ge.jsx)(v.Form.Dropdown.Item,{value:a,title:Xe[a]},a))})]})}var $=require("@raycast/api"),tr=require("@raycast/utils"),yt=require("date-fns");var te=require("react/jsx-runtime");function Bt({pullRequest:e}){let{github:n}=A(),{data:t,isLoading:r,pagination:a}=(0,tr.useCachedPromise)(d=>async({cursor:u})=>{let p=(await n.pullRequestCommits({nodeId:d.id,numberOfItems:25,before:u})).node,c=p.commits.nodes?.filter(y=>y!=null)??[];return c.sort((y,I)=>{let m=y.commit.authoredDate,R=I.commit.authoredDate;return(0,yt.compareDesc)(new Date(m),new Date(R))}),{data:c,hasMore:p.commits.pageInfo.hasPreviousPage,cursor:p.commits.pageInfo.startCursor??void 0}},[e]),o=[...new Map((t??[]).map(d=>[d.commit.id,d])).values()];return(0,te.jsx)($.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:a,children:o.map(d=>{let u=d.commit,i=new Date(u.authoredDate),p=[{date:i,tooltip:(0,yt.format)(i,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let y=nt(u.statusCheckRollup.state);y&&p.unshift(y)}let c;if(u.author){let y={source:u.author.avatarUrl,mask:$.Image.Mask.Circle};c=u.author.name?{value:y,tooltip:u.author.name}:y}return(0,te.jsx)($.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:p,...c?{icon:c}:{},actions:(0,te.jsxs)($.ActionPanel,{children:[(0,te.jsx)($.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,te.jsx)($.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,te.jsxs)($.ActionPanel.Section,{children:[(0,te.jsx)($.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,te.jsx)($.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,te.jsx)($.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,te.jsx)($.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var rr=require("node:crypto"),N=require("@raycast/api"),dt=require("@raycast/utils");var Q=require("react/jsx-runtime"),ar=100,po=4;function Lt({pullRequest:e}){let{octokit:n}=A(),{data:t,isLoading:r,pagination:a}=(0,dt.useCachedPromise)((u,i,p)=>async({page:c})=>{let{data:y}=await n.pulls.listFiles({owner:u,repo:i,pull_number:p,per_page:ar,page:c+1});return{data:y,hasMore:y.length===ar}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,dt.showFailureToast)(u,{title:"Failed loading changed files"})}}),o=t??[],d="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,Q.jsxs)(N.List,{isLoading:r,isShowingDetail:r||o.length>0,pagination:a,navigationTitle:`#${e.number} Diff`,children:[(0,Q.jsx)(N.List.Section,{title:J(o.length,"file",{withNumber:!0}),subtitle:d,children:o.map(u=>{let i=va(u.status);return(0,Q.jsx)(N.List.Item,{title:u.filename,icon:{value:i.icon,tooltip:i.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:N.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:N.Color.Red}}],detail:(0,Q.jsx)(N.List.Item.Detail,{markdown:lo(u)}),actions:(0,Q.jsxs)(N.ActionPanel,{title:u.filename,children:[(0,Q.jsx)(N.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${yo(u.filename)}`}),(0,Q.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,Q.jsxs)(N.ActionPanel.Section,{children:[(0,Q.jsx)(N.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,Q.jsx)(N.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,Q.jsx)(N.List.EmptyView,{icon:N.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,Q.jsx)(N.ActionPanel,{children:(0,Q.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function lo(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:n,remainingLines:t}=_a(e.patch),r=co(n),a=`${r}diff
${n}
${r}`;return t===0?a:`${a}

_\u2026 truncated, ${J(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function co(e){let n=0;for(let[t]of e.matchAll(/`+/g))n=Math.max(n,t.length);return"`".repeat(Math.max(po,n+1))}function yo(e){return(0,rr.createHash)("sha256").update(e).digest("hex")}var M=require("react/jsx-runtime");function He({pullRequest:e,viewer:n,mutateList:t,mutateDetail:r,children:a,sortQuery:o,setSortQuery:d}){let{github:u}=A();async function i(){t&&await t(),r&&await r()}async function p(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(w){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed reopening pull request",message:x(w)})}}async function c(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(w){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:x(w)})}}async function y(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(w){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed closing pull request",message:x(w)})}}async function I(w){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:w}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(re){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed merging pull request",message:x(re)})}}async function m(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(w){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:x(w)})}}async function R(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(w){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:x(w)})}}async function D(w){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:w}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(re){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed enabling auto-merge",message:x(re)})}}async function E(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(w){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed disabling auto-merge",message:x(w)})}}async function g(w){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Assigning to me"});let re=e.assignees.nodes?.filter(de=>!!de).map(de=>de?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...re,w]}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Assigned to me"})}catch(re){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed assigning to me",message:x(re)})}}async function U(w){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Un-assigning from me"});let re=e.assignees.nodes?.filter(de=>!!de).map(de=>de?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:re?.filter(de=>de!==w)}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Un-assigned from me"})}catch(re){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed un-assigning from me",message:x(re)})}}let C=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",B=!e.closed&&!e.merged,_=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===n?.login:!1,Ue=B&&e.isDraft&&_,he=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),gt=B&&e.repository.autoMergeAllowed,br=C||gt,Ir=V(n),Gt=e.assignees.nodes?.some(w=>w?.isViewer),{isOpenInBrowser:gr}=(0,s.getPreferenceValues)(),Ht=(0,M.jsx)(s.Action.OpenInBrowser,{url:e.permalink}),[Mr,mr]=gr?[Ht,a]:[a,Ht];return(0,M.jsxs)(s.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[Mr,mr,(0,M.jsx)(s.Action.Push,{icon:s.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,M.jsx)(Tt,{pullRequest:e,mutate:i})}),(0,M.jsx)(s.Action.Push,{icon:{source:"commit.svg",tintColor:s.Color.PrimaryText},title:"See Commits",shortcut:s.Keyboard.Shortcut.Common.Copy,target:(0,M.jsx)(Bt,{pullRequest:e})}),(0,M.jsx)(s.Action.Push,{icon:s.Icon.CodeBlock,title:"View Diff",shortcut:s.Keyboard.Shortcut.Common.RemoveAll,target:(0,M.jsx)(Lt,{pullRequest:e})}),(0,M.jsx)(s.Action.Push,{icon:s.Icon.Download,title:"Checkout Pull Request",shortcut:s.Keyboard.Shortcut.Common.OpenWith,target:(0,M.jsx)(Ot,{pullRequest:e})}),br&&(0,M.jsxs)(s.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,M.jsx)(M.Fragment,{children:e.isInMergeQueue?(0,M.jsx)(s.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>R()}):C?(0,M.jsx)(s.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>m()}):null}):C?(0,M.jsxs)(M.Fragment,{children:[e.repository.mergeCommitAllowed?(0,M.jsx)(s.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>I("MERGE")}):null,e.repository.squashMergeAllowed?(0,M.jsx)(s.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>I("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,M.jsx)(s.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>I("REBASE")}):null]}):null,gt&&!e.autoMergeRequest&&he.length===1&&(0,M.jsx)(s.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>D(he[0])}),gt&&!e.autoMergeRequest&&he.length>1&&(0,M.jsx)(s.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},children:he.map(w=>(0,M.jsx)(s.Action,{title:xa(w),onAction:()=>D(w)},w))}),B&&e.autoMergeRequest&&(0,M.jsx)(s.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>E()})]}),(0,M.jsxs)(s.ActionPanel.Section,{children:[(0,M.jsx)(So,{pullRequest:e,mutate:i}),n?(0,M.jsx)(s.Action,{title:Gt?"Unassign from Me":"Assign to Me",icon:Ir.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Gt?U(n.id):g(n.id)}):null,(0,M.jsx)(bo,{pullRequest:e,mutate:i}),(0,M.jsx)(Io,{pullRequest:e,mutate:i}),(0,M.jsx)(go,{pullRequest:e,mutate:i}),(0,M.jsx)(Mo,{pullRequest:e,mutate:i})]}),(0,M.jsxs)(s.ActionPanel.Section,{children:[Ue?(0,M.jsx)(s.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>c()}):null,e.closed&&!e.merged?(0,M.jsx)(s.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},onAction:()=>p()}):null,e.closed?null:(0,M.jsx)(s.Action,{title:"Close Pull Request",style:s.Action.Style.Destructive,icon:s.Icon.XMarkCircle,onAction:()=>y()})]}),(0,M.jsxs)(s.ActionPanel.Section,{children:[(0,M.jsx)(s.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,M.jsx)(s.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,M.jsx)(s.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,M.jsx)(s.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,M.jsx)(s.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,M.jsxs)(s.ActionPanel.Section,{children:[(0,M.jsx)(me,{data:wa,sortQuery:o,setSortQuery:d}),(0,M.jsx)(s.Action,{icon:s.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:s.Keyboard.Shortcut.Common.Refresh})]})]})}function So({pullRequest:e,mutate:n}){let{github:t}=A(),[r,a]=(0,_e.useState)(!1),[o,d]=(0,_e.useState)(""),{data:u,isLoading:i}=(0,Te.useCachedPromise)(async(c,y)=>t.repositoryCollaboratorsForPullRequests({owner:c.repository.owner.login,name:c.repository.name,pullRequestNumber:c.number,searchQuery:y}),[e,o],{execute:r});async function p({id:c,text:y}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Requesting review",message:y}),await t.requestReview({pullRequestId:e.id,collaboratorId:c}),await n(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Requested review",message:y})}catch(I){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed requesting review",message:x(I)})}}return(0,M.jsx)(s.ActionPanel.Submenu,{title:"Request Review",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>a(!0),onSearchTextChange:d,isLoading:i,children:u?.repository?.collaborators?.nodes?.filter(c=>!c?.isViewer).map(c=>{if(!c)return null;let y=V(c);return(0,M.jsx)(s.Action,{title:y.text,icon:y.icon,onAction:()=>p({id:c.id,text:y.text})},c.id)})})}function bo({pullRequest:e,mutate:n}){let{github:t}=A(),[r,a]=(0,_e.useState)(!1),{data:o,isLoading:d}=(0,Te.useCachedPromise)(async i=>t.repositoryCollaboratorsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:r});async function u({id:i,text:p}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding assignee",message:p});let c=o?.repository?.pullRequest?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...c,i]}),await n(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added assignee",message:p})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding assignee",message:x(c)})}}return(0,M.jsx)(s.ActionPanel.Submenu,{title:"Add Assignee",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:d?(0,M.jsx)(s.Action,{title:"Loading\u2026"}):o?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let p=V(i);return(0,M.jsx)(s.Action,{title:p.text,icon:p.icon,onAction:()=>u({id:i.id,text:p.text})},i.id)})})}function Io({pullRequest:e,mutate:n}){let{github:t}=A(),[r,a]=(0,_e.useState)(!1),{data:o,isLoading:d}=(0,Te.useCachedPromise)(async i=>t.repositoryProjectsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:r});async function u({id:i,text:p}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding to project",message:p}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:i}),await n(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added to project",message:p})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding to project",message:x(c)})}}return(0,M.jsx)(s.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:d?(0,M.jsx)(s.Action,{title:"Loading\u2026"}):o?.repository?.projectsV2.nodes?.map(i=>i?(0,M.jsx)(s.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function go({pullRequest:e,mutate:n}){let{github:t}=A(),[r,a]=(0,_e.useState)(!1),{data:o,isLoading:d}=(0,Te.useCachedPromise)(async p=>t.milestonesForRepository({owner:p.repository.owner.login,name:p.repository.name}),[e],{execute:r});async function u(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await n(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Removed milestone"})}catch(p){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing milestone",message:x(p)})}}async function i({id:p,text:c}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Setting milestone",message:c}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:p}),await n(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Milestone set",message:c})}catch(y){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed setting milestone",message:x(y)})}}return(0,M.jsx)(s.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:d?(0,M.jsx)(s.Action,{title:"Loading\u2026"}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(s.Action,{title:"No Milestone",onAction:()=>u()}),o?.repository?.milestones?.nodes?.map(p=>p?(0,M.jsx)(s.Action,{title:p.title,onAction:()=>i({id:p.id,text:p.title}),autoFocus:e.milestone?.id===p.id},p.id):null)]})})}function Mo({pullRequest:e}){let{github:n}=A(),{data:t,isLoading:r}=(0,Te.useCachedPromise)(async a=>{let u=(await n.commentsForPullRequest({owner:a.repository.owner.login,name:a.repository.name,number:a.number}))?.repository?.pullRequest?.comments.nodes?.filter(c=>c?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,M.jsx)(M.Fragment,{children:r?(0,M.jsx)(s.Action,{title:"Loading\u2026"}):t&&(0,M.jsx)(s.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:s.Color.PrimaryText}})})}var T=require("@raycast/api"),nr=require("@raycast/utils"),or=require("date-fns");var L=require("react/jsx-runtime");function qt({initialPullRequest:e,mutateList:n}){let{github:t}=A(),r=Ee(),{data:a,isLoading:o,mutate:d}=(0,nr.useCachedPromise)(async I=>(await t.pullRequestDetails({nodeId:I})).node,[e.id],{initialData:e}),u=`# ${a.title}`;a?.body&&(u+=`

${a.body}`);let i=ke(a),p=at(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),c=rt(a),y=Ua(a);return(0,L.jsx)(T.Detail,{isLoading:o,markdown:u,navigationTitle:`#${a.number}`,metadata:(0,L.jsxs)(T.Detail.Metadata,{children:[(0,L.jsx)(T.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,L.jsxs)(T.Detail.Metadata.TagList,{title:"Status",children:[(0,L.jsx)(T.Detail.Metadata.TagList.Item,{...i}),a.autoMergeRequest&&(0,L.jsx)(T.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:T.Color.Yellow})]}),p?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Checks",text:p.text,icon:T.Icon[p.icon]}):null,(0,L.jsx)(T.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Created",text:(0,or.format)(new Date(a.createdAt),"dd MMM")}):null,(0,L.jsx)(T.Detail.Metadata.Label,{title:"Author",...c}),y.length>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:J(y.length,"Reviewer"),children:y.map(I=>I?(0,L.jsx)(T.Detail.Metadata.TagList.Item,{...I},I.id):null)}):null,a.assignees&&a.assignees.totalCount>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:J(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(I=>{if(!I)return null;let m=V(I);return(0,L.jsx)(T.Detail.Metadata.TagList.Item,{...m},I.id)})}):null,a.labels&&a.labels.totalCount>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:J(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(I=>I?(0,L.jsx)(T.Detail.Metadata.TagList.Item,{text:I.name,color:I.color},I.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:J(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(I=>I?(0,L.jsx)(T.Detail.Metadata.TagList.Item,{text:I.title},I.id):null)}):null,a.milestone?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,L.jsx)(He,{pullRequest:a,viewer:r,mutateList:n,mutateDetail:d})})}var $e=require("react/jsx-runtime");function Nt({pullRequest:e,viewer:n,mutateList:t,sortQuery:r,setSortQuery:a,showAuthor:o=!1}){let d=new Date(e.updatedAt),u=(0,ir.useMemo)(()=>ha(e),[e]),i=o?rt(e):null,p=ke(e),c=Ta(e.reviewDecision),y=[{text:(0,Vt.format)(d,"MMM dd"),tooltip:`Updated: ${(0,Vt.format)(d,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(y.unshift({text:{value:`${u}`,color:u>0?Z.Color.PrimaryText:Z.Color.SecondaryText},icon:Z.Icon.Bubble}),y.unshift(c??{icon:{source:Z.Icon.Circle,tintColor:Z.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&y.unshift({tag:{value:"Auto-merge",color:Z.Color.Yellow}}),e.commits.nodes){let m=e.commits.nodes[0]?.commit.statusCheckRollup?.state,R=m?nt(m):null;R&&y.unshift(R)}i&&y.splice(y.length-1,0,{icon:i.icon,tooltip:`Author: ${i.text}`});let I=[`${e.number}`];return e.author?.login&&I.push(e.author.login),(0,$e.jsx)(Z.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:p.icon,tooltip:`Status: ${p.text}`},keywords:I,accessories:y,actions:(0,$e.jsx)(He,{pullRequest:e,viewer:n,mutateList:t,sortQuery:r,setSortQuery:a,children:(0,$e.jsx)(Z.Action.Push,{title:"Show Details",icon:Z.Icon.Sidebar,target:(0,$e.jsx)(qt,{initialPullRequest:e,viewer:n,mutateList:t})})})},e.id)}var ae=require("react/jsx-runtime"),mo=20;function Ro(e){return(0,ae.jsxs)(W.List.Dropdown,{tooltip:"Status",value:e.value,onChange:n=>e.onChange(n),children:[(0,ae.jsx)(W.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"pull-request-open.svg",tintColor:W.Color.Green}}),(0,ae.jsx)(W.List.Dropdown.Item,{value:"merged",title:"Merged",icon:{source:"pull-request-merged.svg",tintColor:W.Color.Purple}}),(0,ae.jsx)(W.List.Dropdown.Item,{value:"draft",title:"Draft",icon:{source:"pull-request-draft.svg",tintColor:W.Color.SecondaryText}}),(0,ae.jsx)(W.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"pull-request-closed.svg",tintColor:W.Color.Red}}),(0,ae.jsx)(W.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"pull-request-open.svg",tintColor:W.Color.PrimaryText}})]})}function ur(e){let{github:n}=A(),[t,r]=(0,sr.useState)(""),[a,o]=(0,Qe.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-pr"}),[d,u]=(0,Qe.useCachedState)("sort-query",Oa,{cacheNamespace:"github-repo-pr"}),i=a==="all"?"":`is:${a}`,{data:p,isLoading:c,mutate:y,pagination:I}=(0,Qe.useCachedPromise)((R,D,E,g)=>async U=>{let C=R&&R.length>0?`repo:${R}`:"",B=await n.searchPullRequests({query:`is:pr ${g} ${C} ${E} archived:false ${D}`.replace(/\s+/g," ").trim(),numberOfItems:mo,after:U.page>0?U.cursor:void 0});return{data:B.search.edges?.map(_=>_?.node).filter(_=>_!=null)??[],hasMore:B.search.pageInfo.hasNextPage,cursor:B.search.pageInfo.endCursor??void 0}},[e.repo,t,d,i]),m=ue(p??[]);return(0,ae.jsx)(W.List,{isLoading:c,onSearchTextChange:r,navigationTitle:e.repo,throttle:!0,pagination:I,searchBarAccessory:(0,ae.jsx)(Ro,{value:a,onChange:o}),children:(0,ae.jsx)(W.List.Section,{title:"Pull Requests",subtitle:`${m.length}`,children:m.map(R=>(0,ae.jsx)(Nt,{showAuthor:!0,pullRequest:R,mutateList:y,sortQuery:d,setSortQuery:u},R.id))})})}var fe=require("@raycast/api");var pr=require("@raycast/utils");var Ao=/\.(md|markdown|mdown|mkdn?)$/i;function lr(e){let{octokit:n}=A(),[t,r]=e.nameWithOwner.split("/");return(0,pr.useCachedPromise)(async(a,o)=>{try{let{data:d}=await n.repos.getReadme({owner:a,repo:o});if(d.encoding!=="base64"||!d.content)return{markdown:"> This README is too large to preview here. Open the repository in your browser to read it.",found:!0};let u=Buffer.from(d.content,"base64").toString("utf-8");return{markdown:Ao.test(d.name)?Ra(u,d.download_url??"",d.path):`\`\`\`
${u}
\`\`\``,found:!0}}catch(d){if(d.status===404)return{markdown:"",found:!1};throw d}},[t,r])}var we=require("react/jsx-runtime");function Ft({repository:e}){let{data:n,isLoading:t}=lr(e),r=n&&!n.found?`# ${e.nameWithOwner}

> This repository doesn't have a README.`:n?.markdown??"";return(0,we.jsx)(fe.Detail,{isLoading:t,navigationTitle:`${e.nameWithOwner} \xB7 README`,markdown:r,actions:(0,we.jsxs)(fe.ActionPanel,{title:e.nameWithOwner,children:[(0,we.jsx)(fe.Action.OpenInBrowser,{url:e.url}),(0,we.jsx)(fe.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL"})]})})}var Y=require("@raycast/api"),cr=require("@raycast/utils");var oe=require("react/jsx-runtime"),Po=25;function kt(e){let{github:n}=A(),[t,r]=e.repository.nameWithOwner.split("/"),{data:a,isLoading:o,pagination:d}=(0,cr.useCachedPromise)((i,p)=>async c=>{let I=(await n.repositoryReleases({owner:i,name:p,numberOfItems:Po,after:c.page>0?c.cursor:void 0})).repository?.releases;return{data:I?.nodes?.filter(m=>m!=null)??[],hasMore:I?.pageInfo?.hasNextPage??!1,cursor:I?.pageInfo?.endCursor??void 0}},[t,r]),u=ue(a??[]);return(0,oe.jsx)(Y.List,{isLoading:o,navigationTitle:e.repository.nameWithOwner,pagination:d,children:u.map(i=>(0,oe.jsx)(Y.List.Item,{title:i.name||i.tagName,subtitle:i.tagName,actions:(0,oe.jsxs)(Y.ActionPanel,{title:i.tagName,children:[i.description&&(0,oe.jsx)(Y.Action.Push,{icon:Y.Icon.Eye,title:"View Release Detail",target:(0,oe.jsx)(Eo,{release:i})}),(0,oe.jsx)(Y.Action.OpenInBrowser,{url:i.url})]}),accessories:i.publishedAt?[{date:new Date(i.publishedAt),tooltip:`Published at: ${new Date(i.publishedAt).toLocaleString()}`}]:void 0},i.id))})}function Eo(e){return(0,oe.jsx)(Y.Detail,{markdown:e.release.description,actions:(0,oe.jsx)(Y.ActionPanel,{title:e.release.tagName,children:(0,oe.jsx)(Y.Action.OpenInBrowser,{url:e.release.url})})})}var P=require("react/jsx-runtime");function jt({repository:e,mutateList:n,onVisit:t,onUpdate:r,onRemove:a,setSortQuery:o,sortQuery:d,sortTypesData:u}){let{github:i}=A(),{baseClonePath:p,repositoryCloneProtocol:c,application:y}=(0,S.getPreferenceValues)(),{vscodeBuild:I}=(0,S.getPreferenceValues)(),m=I||"vscode";function R(g){let U={...e,viewerHasStarred:g,stargazerCount:Math.max(0,e.stargazerCount+(g?1:-1))};return r?.(U),U}async function D(){await(0,S.showToast)({style:S.Toast.Style.Animated,title:"Starring repository",message:e.name});try{await i.addStar({repositoryId:e.id});let g=R(!0);await n(void 0,{optimisticUpdate(U){return Array.isArray(U)?U.map(C=>C.id===g.id?{...C,...g}:C):U}}),await(0,S.showToast)({style:S.Toast.Style.Success,title:"Starred repository",message:e.name})}catch(g){await(0,S.showToast)({style:S.Toast.Style.Failure,title:"Failed starring repository",message:x(g)})}}async function E(){await(0,S.showToast)({style:S.Toast.Style.Animated,title:"Removing star from repository",message:e.name});try{await i.removeStar({repositoryId:e.id});let g=R(!1);await n(void 0,{optimisticUpdate(U){return Array.isArray(U)?U.map(C=>C.id===g.id?{...C,...g}:C):U}}),await(0,S.showToast)({style:S.Toast.Style.Success,title:"Removed star from repository",message:e.name})}catch(g){await(0,S.showToast)({style:S.Toast.Style.Failure,title:"Failed removing star from repository",message:x(g)})}}return(0,P.jsxs)(S.ActionPanel,{title:e.nameWithOwner,children:[(0,P.jsxs)(S.ActionPanel.Section,{children:[(0,P.jsx)(S.Action.OpenInBrowser,{url:e.url,onOpen:()=>t(e)}),(0,P.jsx)(S.ActionPanel.Submenu,{icon:S.Icon.Globe,title:"Open in Web IDE",shortcut:S.Keyboard.Shortcut.Common.Open,children:da.map(g=>(0,P.jsx)(S.Action.OpenInBrowser,{title:g.title,icon:g.icon||(0,yr.getFavicon)(g.baseUrl),url:g.baseUrl+e.nameWithOwner,shortcut:g.shortcut,onOpen:()=>t(e)},g.title))}),p&&y&&(0,P.jsx)(S.Action,{icon:S.Icon.Terminal,title:"Clone and Open (Default Path)",onAction:()=>{t(e),Sa(e)},shortcut:{macOS:{modifiers:["cmd","opt"],key:"o"},Windows:{modifiers:["ctrl","alt"],key:"o"}}}),(0,P.jsx)(S.Action.Push,{icon:S.Icon.Terminal,title:"Clone with Options (Choose Path)",target:(0,P.jsx)(Ct,{repository:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}},onPush:()=>t(e)}),(0,P.jsx)(S.Action.Push,{icon:S.Icon.Download,title:"Download as ZIP",target:(0,P.jsx)(Dt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onPush:()=>t(e)}),(0,P.jsx)(S.Action.OpenInBrowser,{icon:{source:"vscode.svg",tintColor:S.Color.PrimaryText},title:"Clone in VS Code",url:`${m}://vscode.git/clone?url=${e.url}`,shortcut:S.Keyboard.Shortcut.Common.Copy,onOpen:()=>t(e)}),e.viewerHasStarred?(0,P.jsx)(S.Action,{title:"Unstar",icon:S.Icon.Star,onAction:E,shortcut:S.Keyboard.Shortcut.Common.Pin}):(0,P.jsx)(S.Action,{title:"Star",icon:{source:"star-filled.svg",tintColor:S.Color.PrimaryText},onAction:D,shortcut:S.Keyboard.Shortcut.Common.Pin})]}),(0,P.jsxs)(S.ActionPanel.Section,{title:"Open in Raycast",children:[(0,P.jsx)(S.Action.Push,{title:"Show Readme",icon:S.Icon.Book,shortcut:{macOS:{modifiers:["cmd","opt"],key:"r"},Windows:{modifiers:["ctrl","alt"],key:"r"}},target:(0,P.jsx)(Ft,{repository:e}),onPush:()=>t(e)}),(0,P.jsx)(S.Action.Push,{title:"Show Issues",icon:{source:"issue-open.svg",tintColor:S.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"i"},Windows:{modifiers:["ctrl"],key:"i"}},target:(0,P.jsx)(Xa,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,P.jsx)(S.Action.Push,{title:"Show Pull Requests",icon:{source:"pull-request-open.svg",tintColor:S.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"m"},Windows:{modifiers:["ctrl"],key:"m"}},target:(0,P.jsx)(ur,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,P.jsx)(S.Action.Push,{icon:S.Icon.List,title:"Show Releases",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,P.jsx)(kt,{repository:e}),onPush:()=>t(e)}),(0,P.jsx)(S.Action.Push,{icon:S.Icon.SpeechBubble,title:"Show Discussions",shortcut:{macOS:{modifiers:["cmd","ctrl","opt"],key:"d"},Windows:{modifiers:["ctrl","alt"],key:"d"}},target:(0,P.jsx)(ka,{repository:e.nameWithOwner}),onPush:()=>t(e)})]}),(0,P.jsxs)(S.ActionPanel.Section,{title:"Open in Browser",children:[(0,P.jsx)(S.Action.OpenInBrowser,{icon:{source:"pull-request-open.svg",tintColor:S.Color.PrimaryText},title:"Open Pull Requests",url:`${e.url}/pulls`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>t(e)}),(0,P.jsx)(S.Action.OpenInBrowser,{icon:{source:"issue-open.svg",tintColor:S.Color.PrimaryText},title:"Open Issues",url:`${e.url}/issues`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onOpen:()=>t(e)}),(0,P.jsx)(S.Action.OpenInBrowser,{icon:{source:"book.svg",tintColor:S.Color.PrimaryText},title:"Open Wiki",url:`${e.url}/wiki`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"w"},Windows:{modifiers:["ctrl","shift"],key:"w"}},onOpen:()=>t(e)}),(0,P.jsx)(S.Action.OpenInBrowser,{icon:{source:"project.svg",tintColor:S.Color.PrimaryText},title:"Open Projects",url:`${e.url}/projects`,shortcut:{macOS:{modifiers:["cmd","shift","opt"],key:"p"},Windows:{modifiers:["ctrl","shift","alt"],key:"p"}},onOpen:()=>t(e)}),(0,P.jsx)(S.Action.OpenInBrowser,{icon:S.Icon.SpeechBubble,title:"Open Discussions",url:`${e.url}/discussions`,onOpen:()=>t(e)})]}),(0,P.jsxs)(S.ActionPanel.Section,{children:[(0,P.jsx)(S.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL",shortcut:S.Keyboard.Shortcut.Common.CopyPath}),(0,P.jsx)(S.Action.CopyToClipboard,{content:ma(e.nameWithOwner,c),title:"Copy Clone Command",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,P.jsx)(S.Action.CopyToClipboard,{content:e.nameWithOwner,title:"Copy Name with Owner",shortcut:S.Keyboard.Shortcut.Common.CopyName}),(0,P.jsx)(S.Action.CopyToClipboard,{content:e.name,title:"Copy Repository Name"}),(0,P.jsx)(S.Action.CopyToClipboard,{content:e.owner.login,title:"Copy Repository Owner"})]}),(0,P.jsx)(S.ActionPanel.Section,{children:(0,P.jsx)(me,{data:u,sortQuery:d,setSortQuery:o})}),a?(0,P.jsx)(S.ActionPanel.Section,{children:(0,P.jsx)(S.Action,{title:"Remove from Recently Visited",icon:S.Icon.Trash,style:S.Action.Style.Destructive,shortcut:S.Keyboard.Shortcut.Common.Remove,onAction:()=>a(e)})}):null]})}var zt=require("react/jsx-runtime");function St({repository:e,mutateList:n,onVisit:t,onUpdate:r,onRemove:a,sortQuery:o,setSortQuery:d,sortTypesData:u}){let i=V(e.owner),p=e.stargazerCount,c=e.pushedAt?new Date(e.pushedAt):e.updatedAt?new Date(e.updatedAt):void 0,y=[],I=e.primaryLanguage,m=c?(0,Re.isToday)(c)?`${(0,Re.differenceInHours)(Date.now(),c)}h`:(0,Re.format)(c,"MMM d"):void 0;if(I||m){let D=[I?.name,m].filter(Boolean),E=[I?`Language: ${I.name}`:void 0,c?`Updated ${(0,Re.formatDistanceToNow)(c,{addSuffix:!0})}`:void 0].filter(Boolean);y.push({text:D.join(" \u2022 "),tooltip:E.join(" \u2022 ")})}e.isArchived&&y.unshift({tag:{value:"",color:De.Color.Orange},icon:De.Icon.Tray,tooltip:"This repository is archived"}),e.isFork&&y.unshift({icon:{source:"fork.svg",tintColor:De.Color.Purple},tooltip:"This repository is a fork"});let R=e.viewerHasStarred?"\u2605":"\u2606";return(0,zt.jsx)(De.List.Item,{icon:i.icon,title:e.nameWithOwner,...p>0?{subtitle:{value:`${R} ${p}`,tooltip:e.viewerHasStarred?"Starred \xB7 Number of Stars":"Number of Stars"}}:{},accessories:y,actions:(0,zt.jsx)(jt,{repository:e,onVisit:t,onUpdate:r,onRemove:a,mutateList:n,sortQuery:o,setSortQuery:d,sortTypesData:u})})}var dr=require("@raycast/utils");var Sr=(0,dr.withAccessToken)(oa);var xe=require("react/jsx-runtime");function Co(){let{github:e}=A(),{data:n,visitRepository:t,updateRepository:r,removeRepository:a}=ba(void 0,null),[o,d]=(0,It.useCachedState)("sort-query",Ia,{cacheNamespace:"github-my-latest-repo"}),u=Et,{data:i,isLoading:p,mutate:c,pagination:y}=(0,It.useCachedPromise)(g=>async({cursor:U})=>{let C=g.split(":")[0].toUpperCase(),B=g.split(":")[1].toUpperCase(),_=await e.myLatestRepositories({numberOfItems:ia(),after:U,orderByField:C,orderByDirection:B});return{data:Ba(_.viewer.repositories.nodes),hasMore:_.viewer.repositories.pageInfo.hasNextPage,cursor:_.viewer.repositories.pageInfo.endCursor??void 0}},[o],{keepPreviousData:!0}),I=(0,Ae.useMemo)(()=>ue(i??[]),[i]),m=(0,Ae.useMemo)(()=>new Set(I.map(g=>g.id)),[I]);(0,Ae.useEffect)(()=>n.forEach(g=>I.find(U=>U.id===g.id&&t(U))),[I]);let R=(0,Ae.useMemo)(()=>n.filter(g=>m.has(g.id)),[n,m]),D=(0,Ae.useMemo)(()=>new Set(R.map(g=>g.id)),[R]),E=(0,Ae.useMemo)(()=>I.filter(g=>!D.has(g.id)),[D,I]);return(0,xe.jsxs)(bt.List,{isLoading:p,throttle:!0,pagination:y,children:[(0,xe.jsx)(bt.List.Section,{title:"Visited Repositories",subtitle:R?String(R.length):void 0,children:R.map(g=>(0,xe.jsx)(St,{repository:g,mutateList:c,onVisit:t,onUpdate:r,onRemove:a,sortQuery:o,setSortQuery:d,sortTypesData:u},g.id))}),i?(0,xe.jsx)(bt.List.Section,{title:"My Latest Repositories",subtitle:`${E.length}`,children:E.map(g=>(0,xe.jsx)(St,{repository:g,mutateList:c,onVisit:t,onUpdate:r,sortQuery:o,setSortQuery:d,sortTypesData:u},g.id))}):null]})}var fo=Sr(Co);
