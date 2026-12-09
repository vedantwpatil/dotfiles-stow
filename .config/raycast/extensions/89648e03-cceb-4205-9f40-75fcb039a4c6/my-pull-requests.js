"use strict";var da=Object.create;var we=Object.defineProperty;var Sa=Object.getOwnPropertyDescriptor;var ba=Object.getOwnPropertyNames;var Ia=Object.getPrototypeOf,ga=Object.prototype.hasOwnProperty;var Ma=(e,i)=>{for(var t in i)we(e,t,{get:i[t],enumerable:!0})},dt=(e,i,t,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let a of ba(i))!ga.call(e,a)&&a!==t&&we(e,a,{get:()=>i[a],enumerable:!(r=Sa(i,a))||r.enumerable});return e};var St=(e,i,t)=>(t=e!=null?da(Ia(e)):{},dt(i||!e||!e.__esModule?we(t,"default",{value:e,enumerable:!0}):t,e)),ma=e=>dt(we({},"__esModule",{value:!0}),e);var Jr={};Ma(Jr,{default:()=>Zr});module.exports=ma(Jr);var he=require("@raycast/api"),la=require("@raycast/utils"),ca=require("react");var re=require("@raycast/api");var b=require("@raycast/api"),Q=require("@raycast/utils"),ye=require("react");var Pt=require("@octokit/rest"),Et=require("@raycast/api"),Ct=require("@raycast/utils"),Dt=require("graphql-request");var p=St(require("graphql-tag")),Ee=p.default`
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
`,Ra=p.default`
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
  ${Ee}
`,$=p.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Ce=p.default`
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
  ${$}
`,Oe=p.default`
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
  ${Ce}
  ${Ee}
  ${$}
`,Aa=p.default`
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
  ${Ce}
  ${Ee}
  ${$}
`,bt=p.default`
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
`,It=p.default`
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
`,gt=p.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Pa=p.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Mt=p.default`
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
  ${Ce}
  ${Pa}
`,mt=p.default`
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
  ${Ee}
  ${Ce}
  ${$}
`,Ea=p.default`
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
  ${Ee}
  ${Ce}
  ${$}
`,Ca=p.default`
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
`,Rt=p.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,We=p.default`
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
`,Da=p.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,fa=p.default`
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
`,xa=p.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ua=p.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,va=p.default`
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
  ${Ra}
`,_a=p.default`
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
`,ha=p.default`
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
  ${$}
`,Ta=p.default`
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
`,wa=p.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Aa}
`,Oa=p.default`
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
  ${Oe}
`,Ba=p.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Oe}
`,qa=p.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,La=p.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Va=p.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Na=p.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Fa=p.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ja=p.default`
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
  ${Oe}
`,ka=p.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${bt}
`,za=p.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${It}
`,Ga=p.default`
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
  ${bt}
  ${It}
`,Ha=p.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${gt}
`,Qa=p.default`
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
  ${gt}
`,$a=p.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Wa=p.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Mt}
`,Ka=p.default`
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
  ${mt}
`,Ya=p.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ea}
`,Xa=p.default`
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
  ${$}
`,Za=p.default`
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
`,Ja=p.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Ca}
`,er=p.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,tr=p.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ar=p.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,rr=p.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,nr=p.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,or=p.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ir=p.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,sr=p.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,ur=p.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,pr=p.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,lr=p.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,cr=p.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,yr=p.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,dr=p.default`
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
`,Sr=p.default`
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
  ${mt}
`,br=p.default`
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
  ${We}
`,Ir=p.default`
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
  ${We}
`,gr=p.default`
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
`,Mr=p.default`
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
`,mr=p.default`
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
  ${Rt}
  ${$}
`,Rr=p.default`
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
  ${Rt}
`,Ar=p.default`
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
  ${Oe}
`,Pr=p.default`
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
  ${Da}
`,Er=p.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Cr=p.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Dr=p.default`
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
  ${We}
`,fr=p.default`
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
  ${$}
  ${Mt}
`,xr=p.default`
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
  ${$}
`,Ur=p.default`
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
`,vr=(e,i,t,r)=>e();function At(e,i=vr){return{createLinkedBranch(t,r,a){return i(o=>e.request({document:fa,variables:t,requestHeaders:{...r,...o},signal:a}),"createLinkedBranch","mutation",t)},createRef(t,r,a){return i(o=>e.request({document:xa,variables:t,requestHeaders:{...r,...o},signal:a}),"createRef","mutation",t)},deleteLinkedBranch(t,r,a){return i(o=>e.request({document:Ua,variables:t,requestHeaders:{...r,...o},signal:a}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,a){return i(o=>e.request({document:va,variables:t,requestHeaders:{...r,...o},signal:a}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,a){return i(o=>e.request({document:_a,variables:t,requestHeaders:{...r,...o},signal:a}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,a){return i(o=>e.request({document:ha,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,a){return i(o=>e.request({document:Ta,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,a){return i(o=>e.request({document:wa,variables:t,requestHeaders:{...r,...o},signal:a}),"issueDetails","query",t)},searchIssues(t,r,a){return i(o=>e.request({document:Oa,variables:t,requestHeaders:{...r,...o},signal:a}),"searchIssues","query",t)},issueByNumber(t,r,a){return i(o=>e.request({document:Ba,variables:t,requestHeaders:{...r,...o},signal:a}),"issueByNumber","query",t)},closeIssue(t,r,a){return i(o=>e.request({document:qa,variables:t,requestHeaders:{...r,...o},signal:a}),"closeIssue","mutation",t)},reopenIssue(t,r,a){return i(o=>e.request({document:La,variables:t,requestHeaders:{...r,...o},signal:a}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,a){return i(o=>e.request({document:Va,variables:t,requestHeaders:{...r,...o},signal:a}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,a){return i(o=>e.request({document:Na,variables:t,requestHeaders:{...r,...o},signal:a}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,a){return i(o=>e.request({document:Fa,variables:t,requestHeaders:{...r,...o},signal:a}),"addIssueToProject","mutation",t)},createIssue(t,r,a){return i(o=>e.request({document:ja,variables:t,requestHeaders:{...r,...o},signal:a}),"createIssue","mutation",t)},searchIssueMentions(t,r,a){return i(o=>e.request({document:ka,variables:t,requestHeaders:{...r,...o},signal:a}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,a){return i(o=>e.request({document:za,variables:t,requestHeaders:{...r,...o},signal:a}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,a){return i(o=>e.request({document:Ga,variables:t,requestHeaders:{...r,...o},signal:a}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,a){return i(o=>e.request({document:Ha,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,a){return i(o=>e.request({document:Qa,variables:t,requestHeaders:{...r,...o},signal:a}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,a){return i(o=>e.request({document:$a,variables:t,requestHeaders:{...r,...o},signal:a}),"changeProjectStatus","mutation",t)},projectDetails(t,r,a){return i(o=>e.request({document:Wa,variables:t,requestHeaders:{...r,...o},signal:a}),"projectDetails","query",t)},searchPullRequests(t,r,a){return i(o=>e.request({document:Ka,variables:t,requestHeaders:{...r,...o},signal:a}),"searchPullRequests","query",t)},pullRequestDetails(t,r,a){return i(o=>e.request({document:Ya,variables:t,requestHeaders:{...r,...o},signal:a}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,a){return i(o=>e.request({document:Xa,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,a){return i(o=>e.request({document:Za,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,a){return i(o=>e.request({document:Ja,variables:t,requestHeaders:{...r,...o},signal:a}),"pullRequestCommits","query",t)},closePullRequest(t,r,a){return i(o=>e.request({document:er,variables:t,requestHeaders:{...r,...o},signal:a}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,a){return i(o=>e.request({document:tr,variables:t,requestHeaders:{...r,...o},signal:a}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,a){return i(o=>e.request({document:ar,variables:t,requestHeaders:{...r,...o},signal:a}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,a){return i(o=>e.request({document:rr,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,a){return i(o=>e.request({document:nr,variables:t,requestHeaders:{...r,...o},signal:a}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,a){return i(o=>e.request({document:or,variables:t,requestHeaders:{...r,...o},signal:a}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,a){return i(o=>e.request({document:ir,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestToProject","mutation",t)},requestReview(t,r,a){return i(o=>e.request({document:sr,variables:t,requestHeaders:{...r,...o},signal:a}),"requestReview","mutation",t)},mergePullRequest(t,r,a){return i(o=>e.request({document:ur,variables:t,requestHeaders:{...r,...o},signal:a}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,a){return i(o=>e.request({document:pr,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,a){return i(o=>e.request({document:lr,variables:t,requestHeaders:{...r,...o},signal:a}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,a){return i(o=>e.request({document:cr,variables:t,requestHeaders:{...r,...o},signal:a}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,a){return i(o=>e.request({document:yr,variables:t,requestHeaders:{...r,...o},signal:a}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,a){return i(o=>e.request({document:dr,variables:t,requestHeaders:{...r,...o},signal:a}),"createPullRequest","mutation",t)},initPullRequest(t,r,a){return i(o=>e.request({document:Sr,variables:t,requestHeaders:{...r,...o},signal:a}),"initPullRequest","mutation",t)},searchRepositories(t,r,a){return i(o=>e.request({document:br,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositories","query",t)},myLatestRepositories(t,r,a){return i(o=>e.request({document:Ir,variables:t,requestHeaders:{...r,...o},signal:a}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,a){return i(o=>e.request({document:gr,variables:t,requestHeaders:{...r,...o},signal:a}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,a){return i(o=>e.request({document:Mr,variables:t,requestHeaders:{...r,...o},signal:a}),"commentsForPullRequest","query",t)},dataForRepository(t,r,a){return i(o=>e.request({document:mr,variables:t,requestHeaders:{...r,...o},signal:a}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,a){return i(o=>e.request({document:Rr,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,a){return i(o=>e.request({document:Ar,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryIssues","query",t)},repositoryReleases(t,r,a){return i(o=>e.request({document:Pr,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryReleases","query",t)},addStar(t,r,a){return i(o=>e.request({document:Er,variables:t,requestHeaders:{...r,...o},signal:a}),"addStar","mutation",t)},removeStar(t,r,a){return i(o=>e.request({document:Cr,variables:t,requestHeaders:{...r,...o},signal:a}),"removeStar","mutation",t)},myStarredRepositories(t,r,a){return i(o=>e.request({document:Dr,variables:t,requestHeaders:{...r,...o},signal:a}),"myStarredRepositories","query",t)},getViewer(t,r,a){return i(o=>e.request({document:fr,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewer","query",t)},getViewerStats(t,r,a){return i(o=>e.request({document:xr,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,a){return i(o=>e.request({document:Ur,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewerStatsDetails","query",t)}}}var Ke=null,Ye=null,ft=null,_r=(0,Et.getPreferenceValues)();function hr({token:e,type:i}){let t=i==="personal"?`token ${e}`:`bearer ${e}`;ft=e,Ke=At(new Dt.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),Ye=new Pt.Octokit({auth:e})}var xt=Ct.OAuthService.github({personalAccessToken:_r.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:hr});function U(){if(!Ke||!Ye)throw new Error("GitHub clients not initialized");return{github:Ke,octokit:Ye,token:ft}}var E=require("@raycast/api"),ea=require("@raycast/utils"),ta=require("date-fns");var M=require("@raycast/api"),vt=require("lodash");function Be(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var De=require("@raycast/api");function N(e){return e?{icon:{source:e.avatarUrl??De.Icon.Person,mask:De.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:De.Icon.Person,text:"Unknown"}}function qe(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let i=e;throw new Error(`Unknown merge method: ${i}`)}}}function fe(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:M.Color.Purple},text:"Merged",color:M.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:M.Color.Red},text:"Closed",color:M.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:M.Color.SecondaryText},text:"Draft",color:M.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:M.Color.Orange},text:"In Merge Queue",color:M.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:M.Color.Green},text:"Open",color:M.Color.Green}}function Le(e){return N(e.author)}function _t(e){let i=e.reviewRequests?.nodes?.map(r=>{let a=r?.requestedReviewer;if(a){let o;"userName"in a&&(o=a.userName),"teamName"in a&&(o=a.teamName);let I;"githubUsername"in a&&(I=a.githubUsername);let s;return"userAvatarURL"in a&&(s=a.userAvatarURL),"teamAvatarURL"in a&&(s=a.teamAvatarURL),{id:"id"in a?a.id:"",...N({name:o,login:I,avatarUrl:s})}}}),t=(0,vt.uniqBy)(e.reviews?.nodes?.map(r=>({id:r?.author?.id,...N(r?.author)})),"id");return[...i??[],...t??[]]}function ht(e){let i=e.comments.totalCount,t=e.reviews?.nodes?.reduce((a,o)=>a+(o?.bodyText===""?0:1),0)??0,r=e.reviewThreads.nodes?.map(a=>a?.comments.totalCount??0).reduce((a,o)=>a+o,0)??0;return i+t+r}function Ve(e){let i=Be(e);return i?{icon:M.Icon[i.icon],tooltip:`Checks: ${i.text}`}:null}function Tt(e){switch(e){case"added":return{icon:{source:M.Icon.PlusCircle,tintColor:M.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:M.Icon.MinusCircle,tintColor:M.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:M.Icon.ArrowRight,tintColor:M.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:M.Icon.CopyClipboard,tintColor:M.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:M.Icon.Circle,tintColor:M.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:M.Icon.Pencil,tintColor:M.Color.Orange},tooltip:"Changed"};default:return{icon:{source:M.Icon.Pencil,tintColor:M.Color.Orange},tooltip:"Modified"}}}var Xe=400;function wt(e){let i=e.split(`
`);return i.length<=Xe?{patch:e,remainingLines:0}:{patch:i.slice(0,Xe).join(`
`),remainingLines:i.length-Xe}}function Ot(e){switch(e){case"REVIEW_REQUIRED":return{icon:{source:M.Icon.Eye,tintColor:M.Color.Yellow},tooltip:"Review required"};case"CHANGES_REQUESTED":return{icon:{source:M.Icon.Pencil,tintColor:M.Color.Orange},tooltip:"Changes requested"};case"APPROVED":return{icon:{source:M.Icon.CheckCircle,tintColor:M.Color.Green},tooltip:"Approved"};default:return null}}var Bt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],qt="sort:updated-desc";function W(e,i,{suffix:t="s",withNumber:r=!1}={}){let a=`${i}${e!==1?t:""}`;return r?`${e} ${a}`:a}var Lt=require("@raycast/utils");function ge(){let{github:e}=U(),{data:i}=(0,Lt.useCachedPromise)(async()=>(await e.getViewer()).viewer);return i}var n=require("@raycast/api"),me=require("@raycast/utils"),Me=require("react");function f(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var v=require("@raycast/api"),Ne=require("@raycast/utils");var K=require("react/jsx-runtime");function Ze({pullRequest:e,mutate:i}){let{github:t}=U(),{pop:r}=(0,v.useNavigation)(),{handleSubmit:a,itemProps:o}=(0,Ne.useForm)({async onSubmit(I){try{await(0,v.showToast)({style:v.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:I.comment,event:I.event}),await i(),r(),await(0,v.showToast)({style:v.Toast.Style.Success,title:"Review added"})}catch(s){await(0,v.showToast)({style:v.Toast.Style.Failure,title:"Failed to add review",message:f(s)})}},validation:{comment:Ne.FormValidation.Required}});return(0,K.jsxs)(v.Form,{actions:(0,K.jsx)(v.ActionPanel,{children:(0,K.jsx)(v.Action.SubmitForm,{title:"Submit",icon:v.Icon.Plus,onSubmit:a})}),children:[(0,K.jsx)(v.Form.TextArea,{...o.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,K.jsxs)(v.Form.Dropdown,{...o.event,title:"Review Type",children:[(0,K.jsx)(v.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,K.jsx)(v.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,K.jsx)(v.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var Qt=require("node:child_process"),at=require("node:fs"),$t=St(require("node:path")),Wt=require("node:util"),m=require("@raycast/api"),ce=require("@raycast/utils");var et=require("node:child_process");var Nt=require("node:util"),F=require("@raycast/api"),Tr=require("@raycast/utils");var On=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:F.Color.PrimaryText},shortcut:F.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:F.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:F.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:F.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:F.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:F.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:F.Color.PrimaryText}}];var wr=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Or=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Br=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Bn=wr[0].value,qn=Or[0].value,Ln=Br[0].value;var Ft=["git","gh"],jt={git:"Git",gh:"GitHub CLI"};var kt=(e,i,t)=>{let r=t?.gitFlags??[],a=t?.targetDir??"",o=["clone",...r,tt(e,i)];return a&&o.push(a),o},zt=(e,i)=>{let t=i?.gitFlags??[],r=i?.targetDir??"",a=["repo","clone",e];return r&&a.push(r),t.length>0&&a.push("--",...t),a},Je=(0,Nt.promisify)(et.execFile),qr=["/gh","\\gh","/gh.exe","\\gh.exe"],xe="\x1B",Vt="\x07",Lr=new RegExp(`${xe}][^${Vt}${xe}]*(?:${Vt}|${xe}\\\\)`,"g"),Vr=new RegExp(`${xe}\\[[0-9;?]*[A-Za-z]`,"g"),Nr=new RegExp(`${xe}\\([0-9A-Za-z]`,"g");function Fr(e){let i=e.replace(Lr,"").replace(Vr,"").replace(Nr,"");for(let t of i.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&qr.some(a=>r.endsWith(a)))return r}}async function jr(){let e=process.env.SHELL;if(e)for(let i of["-l","-i"])try{let{stdout:t}=await Je(e,[i,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=Fr(t.toString());if(r)return r}catch{}return"gh"}async function Gt(){let e=await jr();try{await Je(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Je(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var tt=(e,i)=>i==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function Ht(e,i,t){if(t)return`repo:${t}`;let r=i.filter(Boolean);return e==="all"?"":e==="exclude"?r.map(a=>`-repo:${a}`).join(" "):r.map(a=>`repo:${a}`).join(" ")}var ae=require("react/jsx-runtime");function Fe(e){return{title:"Copy Error",onAction:()=>m.Clipboard.copy(e)}}function rt({pullRequest:e}){let{repositoryCloneProtocol:i}=(0,m.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,ce.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(a){let o=e.repository.name,I=e.repository.nameWithOwner,s=$t.default.join(a.clonePath[0],o),l=(0,Wt.promisify)(Qt.execFile);try{await(0,m.showToast)({title:`Checking out PR #${e.number}`,style:m.Toast.Style.Animated});let c;if(a.checkoutTool==="gh"){let u=await Gt();if(!u.available){let d=u.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,ce.showFailureToast)(d,{title:u.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:Fe(d)});return}(0,at.existsSync)(s)||(await(0,m.showToast)({title:`Cloning ${I}`,message:`to ${s}`,style:m.Toast.Style.Animated}),await l(u.executable,zt(I,{targetDir:s}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${s}`,style:m.Toast.Style.Animated}),await l(u.executable,["pr","checkout",String(e.number),"--repo",I],{cwd:s}),c=`Checked out PR #${e.number} in ${o}`}else{(0,at.existsSync)(s)||(await(0,m.showToast)({title:`Cloning ${I}`,message:`to ${s}`,style:m.Toast.Style.Animated}),await l("git",kt(I,i,{targetDir:s}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${s}`,style:m.Toast.Style.Animated});let u=tt(I,i);await l("git",["fetch",u,`refs/pull/${e.number}/head`],{cwd:s}),await l("git",["switch","--detach","FETCH_HEAD"],{cwd:s}),c=`Checked out PR #${e.number} (detached HEAD)`}await(0,m.open)(s),await(0,m.popToRoot)(),await(0,m.showHUD)(c)}catch(c){let u=c instanceof Error?c.message:String(c);if(u.includes("Repository not found")){await(0,ce.showFailureToast)(c,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:Fe(u)});return}if(u.includes("already exists")){await(0,ce.showFailureToast)(c,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:Fe(u)});return}await(0,ce.showFailureToast)(c,{title:"Failed checking out pull request",primaryAction:Fe(u)})}}});return(0,ae.jsxs)(m.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,ae.jsx)(m.ActionPanel,{children:(0,ae.jsx)(m.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,ae.jsx)(m.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,ae.jsx)(m.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,ae.jsx)(m.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:Ft.map(a=>(0,ae.jsx)(m.Form.Dropdown.Item,{value:a,title:jt[a]},a))})]})}var O=require("@raycast/api"),Kt=require("@raycast/utils"),je=require("date-fns");var k=require("react/jsx-runtime");function nt({pullRequest:e}){let{github:i}=U(),{data:t,isLoading:r,pagination:a}=(0,Kt.useCachedPromise)(I=>async({cursor:s})=>{let c=(await i.pullRequestCommits({nodeId:I.id,numberOfItems:25,before:s})).node,u=c.commits.nodes?.filter(d=>d!=null)??[];return u.sort((d,g)=>{let h=d.commit.authoredDate,P=g.commit.authoredDate;return(0,je.compareDesc)(new Date(h),new Date(P))}),{data:u,hasMore:c.commits.pageInfo.hasPreviousPage,cursor:c.commits.pageInfo.startCursor??void 0}},[e]),o=[...new Map((t??[]).map(I=>[I.commit.id,I])).values()];return(0,k.jsx)(O.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:a,children:o.map(I=>{let s=I.commit,l=new Date(s.authoredDate),c=[{date:l,tooltip:(0,je.format)(l,"EEEE d MMMM yyyy 'at' HH:mm")}];if(s.statusCheckRollup?.state){let d=Ve(s.statusCheckRollup.state);d&&c.unshift(d)}let u;if(s.author){let d={source:s.author.avatarUrl,mask:O.Image.Mask.Circle};u=s.author.name?{value:d,tooltip:s.author.name}:d}return(0,k.jsx)(O.List.Item,{title:s.message,subtitle:{value:s.abbreviatedOid,tooltip:s.oid},accessories:c,...u?{icon:u}:{},actions:(0,k.jsxs)(O.ActionPanel,{children:[(0,k.jsx)(O.Action.OpenInBrowser,{title:"Open Commit in Browser",url:s.url}),(0,k.jsx)(O.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:s.treeUrl}),(0,k.jsxs)(O.ActionPanel.Section,{children:[(0,k.jsx)(O.Action.CopyToClipboard,{content:s.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,k.jsx)(O.Action.CopyToClipboard,{content:s.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,k.jsx)(O.Action.CopyToClipboard,{content:s.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,k.jsx)(O.Action.CopyToClipboard,{content:s.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},s.id)})})}var Xt=require("node:crypto"),_=require("@raycast/api"),ke=require("@raycast/utils");var B=require("react/jsx-runtime"),Yt=100,kr=4;function ot({pullRequest:e}){let{octokit:i}=U(),{data:t,isLoading:r,pagination:a}=(0,ke.useCachedPromise)((s,l,c)=>async({page:u})=>{let{data:d}=await i.pulls.listFiles({owner:s,repo:l,pull_number:c,per_page:Yt,page:u+1});return{data:d,hasMore:d.length===Yt}},[e.repository.owner.login,e.repository.name,e.number],{async onError(s){await(0,ke.showFailureToast)(s,{title:"Failed loading changed files"})}}),o=t??[],I="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,B.jsxs)(_.List,{isLoading:r,isShowingDetail:r||o.length>0,pagination:a,navigationTitle:`#${e.number} Diff`,children:[(0,B.jsx)(_.List.Section,{title:W(o.length,"file",{withNumber:!0}),subtitle:I,children:o.map(s=>{let l=Tt(s.status);return(0,B.jsx)(_.List.Item,{title:s.filename,icon:{value:l.icon,tooltip:l.tooltip},subtitle:s.previous_filename?{value:s.previous_filename,tooltip:`${s.previous_filename} \u2192 ${s.filename}`}:void 0,accessories:[{text:{value:`+${s.additions}`,color:_.Color.Green}},{text:{value:`\u2212${s.deletions}`,color:_.Color.Red}}],detail:(0,B.jsx)(_.List.Item.Detail,{markdown:zr(s)}),actions:(0,B.jsxs)(_.ActionPanel,{title:s.filename,children:[(0,B.jsx)(_.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${Hr(s.filename)}`}),(0,B.jsx)(_.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,B.jsxs)(_.ActionPanel.Section,{children:[(0,B.jsx)(_.Action.CopyToClipboard,{content:s.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),s.patch?(0,B.jsx)(_.Action.CopyToClipboard,{content:s.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},s.sha+s.filename)})}),(0,B.jsx)(_.List.EmptyView,{icon:_.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,B.jsx)(_.ActionPanel,{children:(0,B.jsx)(_.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function zr(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:i,remainingLines:t}=wt(e.patch),r=Gr(i),a=`${r}diff
${i}
${r}`;return t===0?a:`${a}

_\u2026 truncated, ${W(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function Gr(e){let i=0;for(let[t]of e.matchAll(/`+/g))i=Math.max(i,t.length);return"`".repeat(Math.max(kr,i+1))}function Hr(e){return(0,Xt.createHash)("sha256").update(e).digest("hex")}var L=require("@raycast/api"),Y=require("react/jsx-runtime"),Jt=({sortQuery:e,setSortQuery:i,data:t})=>i?(0,Y.jsxs)(L.ActionPanel.Submenu,{title:"Sort by",icon:L.Icon.ArrowUp,shortcut:L.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,Y.jsx)(Zt,{title:r,value:a,sortQuery:e??"",setSortQuery:i},a||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,Y.jsx)(L.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,Y.jsx)(Zt,{title:r,value:a,sortQuery:e??"",setSortQuery:i},a))})]}):(0,Y.jsx)(Y.Fragment,{}),Zt=({title:e,value:i,sortQuery:t,setSortQuery:r})=>(0,Y.jsx)(L.Action,{title:e,icon:t===i?{source:L.Icon.CheckCircle,tintColor:L.Color.Green}:L.Icon.Circle,onAction:()=>r(i)});var S=require("react/jsx-runtime");function Ue({pullRequest:e,viewer:i,mutateList:t,mutateDetail:r,children:a,sortQuery:o,setSortQuery:I}){let{github:s}=U();async function l(){t&&await t(),r&&await r()}async function c(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await s.reopenPullRequest({nodeId:e.id}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed reopening pull request",message:f(R)})}}async function u(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await s.markPullRequestReadyForReview({nodeId:e.id}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:f(R)})}}async function d(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await s.closePullRequest({nodeId:e.id}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed closing pull request",message:f(R)})}}async function g(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await s.mergePullRequest({nodeId:e.id,method:R}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(T){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed merging pull request",message:f(T)})}}async function h(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await s.addPullRequestToMergeQueue({nodeId:e.id}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:f(R)})}}async function P(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await s.removePullRequestFromMergeQueue({nodeId:e.id}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:f(R)})}}async function X(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await s.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:R}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(T){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed enabling auto-merge",message:f(T)})}}async function w(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await s.disablePullRequestAutoMerge({nodeId:e.id}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed disabling auto-merge",message:f(R)})}}async function z(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Assigning to me"});let T=e.assignees.nodes?.filter(q=>!!q).map(q=>q?.id)??[];await s.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...T,R]}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Assigned to me"})}catch(T){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed assigning to me",message:f(T)})}}async function oe(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Un-assigning from me"});let T=e.assignees.nodes?.filter(q=>!!q).map(q=>q?.id)??[];await s.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:T?.filter(q=>q!==R)}),await l(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Un-assigned from me"})}catch(T){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed un-assigning from me",message:f(T)})}}let G=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",Z=!e.closed&&!e.merged,Se=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===i?.login:!1,be=Z&&e.isDraft&&Se,ie=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),se=Z&&e.repository.autoMergeAllowed,Ie=G||se,Te=N(i),C=e.assignees.nodes?.some(R=>R?.isViewer),{isOpenInBrowser:H}=(0,n.getPreferenceValues)(),V=(0,S.jsx)(n.Action.OpenInBrowser,{url:e.permalink}),[ue,J]=H?[V,a]:[a,V];return(0,S.jsxs)(n.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[ue,J,(0,S.jsx)(n.Action.Push,{icon:n.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,S.jsx)(Ze,{pullRequest:e,mutate:l})}),(0,S.jsx)(n.Action.Push,{icon:{source:"commit.svg",tintColor:n.Color.PrimaryText},title:"See Commits",shortcut:n.Keyboard.Shortcut.Common.Copy,target:(0,S.jsx)(nt,{pullRequest:e})}),(0,S.jsx)(n.Action.Push,{icon:n.Icon.CodeBlock,title:"View Diff",shortcut:n.Keyboard.Shortcut.Common.RemoveAll,target:(0,S.jsx)(ot,{pullRequest:e})}),(0,S.jsx)(n.Action.Push,{icon:n.Icon.Download,title:"Checkout Pull Request",shortcut:n.Keyboard.Shortcut.Common.OpenWith,target:(0,S.jsx)(rt,{pullRequest:e})}),Ie&&(0,S.jsxs)(n.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,S.jsx)(S.Fragment,{children:e.isInMergeQueue?(0,S.jsx)(n.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>P()}):G?(0,S.jsx)(n.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>h()}):null}):G?(0,S.jsxs)(S.Fragment,{children:[e.repository.mergeCommitAllowed?(0,S.jsx)(n.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g("MERGE")}):null,e.repository.squashMergeAllowed?(0,S.jsx)(n.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>g("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,S.jsx)(n.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>g("REBASE")}):null]}):null,se&&!e.autoMergeRequest&&ie.length===1&&(0,S.jsx)(n.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},onAction:()=>X(ie[0])}),se&&!e.autoMergeRequest&&ie.length>1&&(0,S.jsx)(n.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},children:ie.map(R=>(0,S.jsx)(n.Action,{title:qe(R),onAction:()=>X(R)},R))}),Z&&e.autoMergeRequest&&(0,S.jsx)(n.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},onAction:()=>w()})]}),(0,S.jsxs)(n.ActionPanel.Section,{children:[(0,S.jsx)(Qr,{pullRequest:e,mutate:l}),i?(0,S.jsx)(n.Action,{title:C?"Unassign from Me":"Assign to Me",icon:Te.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>C?oe(i.id):z(i.id)}):null,(0,S.jsx)($r,{pullRequest:e,mutate:l}),(0,S.jsx)(Wr,{pullRequest:e,mutate:l}),(0,S.jsx)(Kr,{pullRequest:e,mutate:l}),(0,S.jsx)(Yr,{pullRequest:e,mutate:l})]}),(0,S.jsxs)(n.ActionPanel.Section,{children:[be?(0,S.jsx)(n.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>u()}):null,e.closed&&!e.merged?(0,S.jsx)(n.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:n.Color.PrimaryText},onAction:()=>c()}):null,e.closed?null:(0,S.jsx)(n.Action,{title:"Close Pull Request",style:n.Action.Style.Destructive,icon:n.Icon.XMarkCircle,onAction:()=>d()})]}),(0,S.jsxs)(n.ActionPanel.Section,{children:[(0,S.jsx)(n.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,S.jsx)(n.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,S.jsx)(n.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,S.jsx)(n.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,S.jsx)(n.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,S.jsxs)(n.ActionPanel.Section,{children:[(0,S.jsx)(Jt,{data:Bt,sortQuery:o,setSortQuery:I}),(0,S.jsx)(n.Action,{icon:n.Icon.ArrowClockwise,title:"Refresh",onAction:l,shortcut:n.Keyboard.Shortcut.Common.Refresh})]})]})}function Qr({pullRequest:e,mutate:i}){let{github:t}=U(),[r,a]=(0,Me.useState)(!1),[o,I]=(0,Me.useState)(""),{data:s,isLoading:l}=(0,me.useCachedPromise)(async(u,d)=>t.repositoryCollaboratorsForPullRequests({owner:u.repository.owner.login,name:u.repository.name,pullRequestNumber:u.number,searchQuery:d}),[e,o],{execute:r});async function c({id:u,text:d}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Requesting review",message:d}),await t.requestReview({pullRequestId:e.id,collaboratorId:u}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Requested review",message:d})}catch(g){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed requesting review",message:f(g)})}}return(0,S.jsx)(n.ActionPanel.Submenu,{title:"Request Review",icon:n.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>a(!0),onSearchTextChange:I,isLoading:l,children:s?.repository?.collaborators?.nodes?.filter(u=>!u?.isViewer).map(u=>{if(!u)return null;let d=N(u);return(0,S.jsx)(n.Action,{title:d.text,icon:d.icon,onAction:()=>c({id:u.id,text:d.text})},u.id)})})}function $r({pullRequest:e,mutate:i}){let{github:t}=U(),[r,a]=(0,Me.useState)(!1),{data:o,isLoading:I}=(0,me.useCachedPromise)(async l=>t.repositoryCollaboratorsForPullRequests({owner:l.repository.owner.login,name:l.repository.name,pullRequestNumber:l.number}),[e],{execute:r});async function s({id:l,text:c}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Adding assignee",message:c});let u=o?.repository?.pullRequest?.assignees.nodes?.filter(d=>!!d).map(d=>d?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...u,l]}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Added assignee",message:c})}catch(u){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed adding assignee",message:f(u)})}}return(0,S.jsx)(n.ActionPanel.Submenu,{title:"Add Assignee",icon:n.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:I?(0,S.jsx)(n.Action,{title:"Loading\u2026"}):o?.repository?.collaborators?.nodes?.map(l=>{if(!l)return null;let c=N(l);return(0,S.jsx)(n.Action,{title:c.text,icon:c.icon,onAction:()=>s({id:l.id,text:c.text})},l.id)})})}function Wr({pullRequest:e,mutate:i}){let{github:t}=U(),[r,a]=(0,Me.useState)(!1),{data:o,isLoading:I}=(0,me.useCachedPromise)(async l=>t.repositoryProjectsForPullRequests({owner:l.repository.owner.login,name:l.repository.name,pullRequestNumber:l.number}),[e],{execute:r});async function s({id:l,text:c}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:l}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Added to project",message:c})}catch(u){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed adding to project",message:f(u)})}}return(0,S.jsx)(n.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:I?(0,S.jsx)(n.Action,{title:"Loading\u2026"}):o?.repository?.projectsV2.nodes?.map(l=>l?(0,S.jsx)(n.Action,{title:l.title,onAction:()=>s({id:l.id,text:l.title})},l.id):null)})}function Kr({pullRequest:e,mutate:i}){let{github:t}=U(),[r,a]=(0,Me.useState)(!1),{data:o,isLoading:I}=(0,me.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:r});async function s(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed removing milestone",message:f(c)})}}async function l({id:c,text:u}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Setting milestone",message:u}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:c}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Milestone set",message:u})}catch(d){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed setting milestone",message:f(d)})}}return(0,S.jsx)(n.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:I?(0,S.jsx)(n.Action,{title:"Loading\u2026"}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(n.Action,{title:"No Milestone",onAction:()=>s()}),o?.repository?.milestones?.nodes?.map(c=>c?(0,S.jsx)(n.Action,{title:c.title,onAction:()=>l({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}function Yr({pullRequest:e}){let{github:i}=U(),{data:t,isLoading:r}=(0,me.useCachedPromise)(async a=>{let s=(await i.commentsForPullRequest({owner:a.repository.owner.login,name:a.repository.name,number:a.number}))?.repository?.pullRequest?.comments.nodes?.filter(u=>u?.author?.login==="vercel");return s?.length?s.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,S.jsx)(S.Fragment,{children:r?(0,S.jsx)(n.Action,{title:"Loading\u2026"}):t&&(0,S.jsx)(n.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:n.Color.PrimaryText}})})}var x=require("react/jsx-runtime");function ve({initialPullRequest:e,mutateList:i}){let{github:t}=U(),r=ge(),{data:a,isLoading:o,mutate:I}=(0,ea.useCachedPromise)(async g=>(await t.pullRequestDetails({nodeId:g})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let l=fe(a),c=Be(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),u=Le(a),d=_t(a);return(0,x.jsx)(E.Detail,{isLoading:o,markdown:s,navigationTitle:`#${a.number}`,metadata:(0,x.jsxs)(E.Detail.Metadata,{children:[(0,x.jsx)(E.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,x.jsxs)(E.Detail.Metadata.TagList,{title:"Status",children:[(0,x.jsx)(E.Detail.Metadata.TagList.Item,{...l}),a.autoMergeRequest&&(0,x.jsx)(E.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:E.Color.Yellow})]}),c?(0,x.jsx)(E.Detail.Metadata.Label,{title:"Checks",text:c.text,icon:E.Icon[c.icon]}):null,(0,x.jsx)(E.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,x.jsx)(E.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,x.jsx)(E.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,x.jsx)(E.Detail.Metadata.Label,{title:"Created",text:(0,ta.format)(new Date(a.createdAt),"dd MMM")}):null,(0,x.jsx)(E.Detail.Metadata.Label,{title:"Author",...u}),d.length>0?(0,x.jsx)(E.Detail.Metadata.TagList,{title:W(d.length,"Reviewer"),children:d.map(g=>g?(0,x.jsx)(E.Detail.Metadata.TagList.Item,{...g},g.id):null)}):null,a.assignees&&a.assignees.totalCount>0?(0,x.jsx)(E.Detail.Metadata.TagList,{title:W(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(g=>{if(!g)return null;let h=N(g);return(0,x.jsx)(E.Detail.Metadata.TagList.Item,{...h},g.id)})}):null,a.labels&&a.labels.totalCount>0?(0,x.jsx)(E.Detail.Metadata.TagList,{title:W(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(g=>g?(0,x.jsx)(E.Detail.Metadata.TagList.Item,{text:g.name,color:g.color},g.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,x.jsx)(E.Detail.Metadata.TagList,{title:W(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(g=>g?(0,x.jsx)(E.Detail.Metadata.TagList.Item,{text:g.title},g.id):null)}):null,a.milestone?(0,x.jsx)(E.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,x.jsx)(Ue,{pullRequest:a,viewer:r,mutateList:i,mutateDetail:I})})}var aa=require("@raycast/utils");var ze=(0,aa.withAccessToken)(xt);var ra=require("@raycast/utils");function Ge(){let{github:e}=U(),r=["user:@me",...ge()?.organizations?.nodes?.flatMap(a=>a?.login?[`org:${a.login}`]:[])??[]].join(" ");return(0,ra.useCachedPromise)(async a=>{let I=(await Promise.allSettled(a.split(" ").map(s=>e.searchRepositories({query:`${s} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(s=>s.status==="fulfilled"?s.value.search.nodes:[]);return[...new Map(I.map(s=>[s.id,s])).values()].sort((s,l)=>new Date(l.updatedAt).getTime()-new Date(s.updatedAt).getTime())},[r])}var A=require("react/jsx-runtime"),it=e=>e?e.reduce((i,t)=>(t?.id&&t?.name&&i.push({id:t.id,name:t.name}),i),[]):[],na=(e,i,t)=>{if(!t||e.some(o=>o.name===t))return e;let a=i.find(o=>o.name===t);return a?[...e,a]:[...e,{id:`virtual-${t}`,name:t}]};function st({draftValues:e}){let{push:i}=(0,b.useNavigation)(),{data:t}=Ge(),{github:r}=U(),[a,o]=(0,ye.useState)(""),[I,s]=(0,ye.useState)(""),{handleSubmit:l,itemProps:c,values:u,setValue:d,reset:g,focus:h}=(0,Q.useForm)({async onSubmit(y){let D=await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Creating pull request"});try{let pe=(await r.createPullRequest({repositoryId:y.repository,from:y.from,into:y.into,title:y.title,body:y.description,isDraft:y.draft}))?.createPullRequest?.pullRequest?.id;if(pe){let le=await r.initPullRequest({pullRequestId:pe,reviewersIds:y.reviewers,assigneeIds:y.assignees,labelsIds:y.labels,milestoneId:y.milestone||null});await Promise.all(y.projects.map(Pe=>r.addPullRequestToProject({pullRequestId:pe,projectId:Pe})));let te=le?.updatePullRequest?.pullRequest;if(D.style=b.Toast.Style.Success,D.title="Created pull request",y.autoMerge)try{await r.enablePullRequestAutoMerge({nodeId:pe,mergeMethod:y.autoMergeMethod||z[0]})}catch(Pe){D.style=b.Toast.Style.Success,D.title="Created pull request, but auto-merge failed",D.message=f(Pe)}te&&(D.primaryAction={title:"Open Pull Request",shortcut:b.Keyboard.Shortcut.Common.OpenWith,onAction:()=>i((0,A.jsx)(ve,{initialPullRequest:te}))},D.secondaryAction={title:"Copy URL",shortcut:b.Keyboard.Shortcut.Common.Copy,onAction:()=>b.Clipboard.copy(te.permalink)})}g({title:"",from:"",into:"",draft:!1,autoMerge:!1,autoMergeMethod:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:""}),h("repository")}catch(ee){D.style=b.Toast.Style.Failure,D.title="Failed creating pull request",D.message=f(ee)}},initialValues:{repository:e?.repository??"",from:e?.from??"",into:e?.into??"",draft:e?.draft??!1,autoMerge:e?.autoMerge??!1,autoMergeMethod:e?.autoMergeMethod??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??""},validation:{repository:Q.FormValidation.Required,from:Q.FormValidation.Required,into:Q.FormValidation.Required,title:Q.FormValidation.Required}}),{data:P,isLoading:X}=(0,Q.useCachedPromise)(y=>{let D=t?.find(ee=>ee.id===y);return D?r.dataForRepository({owner:D.owner.login,name:D.name}):Promise.resolve(null)},[u.repository],{execute:!!u.repository}),w=P?.repository?.autoMergeAllowed??!1,z=[P?.repository?.mergeCommitAllowed&&"MERGE",P?.repository?.squashMergeAllowed&&"SQUASH",P?.repository?.rebaseMergeAllowed&&"REBASE"].filter(Boolean),oe=P?.repository?.defaultBranchRef,G=oe?.name??"",Z=P?.repository?.collaborators?.nodes,Se=Z?.filter(y=>!y?.isViewer),be=P?.repository?.labels?.nodes,ie=P?.repository?.projectsV2?.nodes,se=P?.repository?.milestones?.nodes,Ie=(y,D)=>{let ee=t?.find(pe=>pe.id===y);return ee?r.searchRepositoryBranches({owner:ee.owner.login,name:ee.name,query:D.trim()}):Promise.resolve(null)},{data:Te,isLoading:C}=(0,Q.useCachedPromise)(Ie,[u.repository,a],{execute:!!u.repository&&a.trim().length>0}),{data:H,isLoading:V}=(0,Q.useCachedPromise)(Ie,[u.repository,I],{execute:!!u.repository&&I.trim().length>0}),ue=it(P?.repository?.refs?.nodes),J=it(Te?.repository?.refs?.nodes??P?.repository?.refs?.nodes),R=na(J,ue,u.from),T=it(H?.repository?.refs?.nodes??P?.repository?.refs?.nodes),q=na(T.filter(y=>y.name!==u.from),ue,u.into);return(0,ye.useEffect)(()=>{let y=P?.repository?.pullRequestTemplates?.[0];y&&y.body&&!u.description&&d("description",y.body),oe&&d("into",oe.name)},[P]),(0,ye.useEffect)(()=>{u.from&&u.into&&u.from===u.into&&(G&&G!==u.from?d("into",G):d("into",""))},[u.from,u.into,G]),(0,ye.useEffect)(()=>{d("from",""),d("into",""),d("description",""),d("reviewers",[]),d("assignees",[]),d("labels",[]),d("projects",[]),d("milestone","")},[u.repository]),(0,A.jsxs)(b.Form,{actions:(0,A.jsx)(b.ActionPanel,{children:(0,A.jsx)(b.Action.SubmitForm,{onSubmit:l,title:"Create Pull Request"})}),enableDrafts:!0,isLoading:X,children:[(0,A.jsx)(b.Form.Dropdown,{...c.repository,title:"Repository",storeValue:!0,children:t?.map(y=>(0,A.jsx)(b.Form.Dropdown.Item,{title:y.nameWithOwner,value:y.id,icon:{source:y.owner.avatarUrl,mask:b.Image.Mask.Circle}},y.id))}),(0,A.jsx)(b.Form.Dropdown,{...c.from,title:"From",isLoading:C,throttle:!0,onSearchTextChange:o,children:R?R.map(y=>y?(0,A.jsx)(b.Form.Dropdown.Item,{title:y.name,value:y.name},y?.id):null):null}),(0,A.jsx)(b.Form.Dropdown,{...c.into,title:"Into",storeValue:!0,isLoading:V,throttle:!0,onSearchTextChange:s,children:q?q.map(y=>y?(0,A.jsx)(b.Form.Dropdown.Item,{title:y.name,value:y.name},y?.id):null):null}),(0,A.jsx)(b.Form.Checkbox,{...c.draft,label:"As draft"}),w&&(0,A.jsx)(b.Form.Checkbox,{...c.autoMerge,label:"Enable auto-merge"}),w&&u.autoMerge&&z.length>1&&(0,A.jsx)(b.Form.Dropdown,{...c.autoMergeMethod,title:"Auto-merge Method",children:z.map(y=>(0,A.jsx)(b.Form.Dropdown.Item,{title:qe(y),value:y},y))}),(0,A.jsx)(b.Form.Separator,{}),(0,A.jsx)(b.Form.TextField,{...c.title,title:"Title",placeholder:"Pull request title"}),(0,A.jsx)(b.Form.TextArea,{...c.description,placeholder:"Pull request description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,A.jsx)(b.Form.TagPicker,{...c.reviewers,title:"Reviewers",children:Se?.map(y=>{if(!y)return null;let D=N(y);return(0,A.jsx)(b.Form.TagPicker.Item,{icon:D.icon,title:D.text,value:y.id},y.id)})}),(0,A.jsx)(b.Form.TagPicker,{...c.assignees,title:"Assignees",children:Z?.map(y=>{if(!y)return null;let D=N(y);return(0,A.jsx)(b.Form.TagPicker.Item,{icon:D.icon,title:D.text,value:y.id},y.id)})}),(0,A.jsx)(b.Form.TagPicker,{...c.labels,title:"Labels",children:be?.map(y=>y?(0,A.jsx)(b.Form.TagPicker.Item,{title:y.name,value:y.id,icon:{source:b.Icon.Dot,tintColor:y.color}},y.id):null)}),(0,A.jsx)(b.Form.TagPicker,{...c.projects,title:"Projects",children:ie?.map(y=>y?(0,A.jsx)(b.Form.TagPicker.Item,{title:y.title,value:y.id},y.id):null)}),(0,A.jsxs)(b.Form.Dropdown,{...c.milestone,title:"Milestone",children:[(0,A.jsx)(b.Form.Dropdown.Item,{value:"",title:"None"}),se?.map(y=>y?(0,A.jsx)(b.Form.Dropdown.Item,{title:y.title,value:y.id},y.id):null)]})]})}var jo=ze(st);var Re=require("react/jsx-runtime");function ut({error:e}){return e?(0,Re.jsx)(re.List.EmptyView,{icon:re.Icon.Warning,title:"Failed to Load Pull Requests",description:f(e)}):(0,Re.jsx)(re.List.EmptyView,{title:"No pull requests found",actions:(0,Re.jsx)(re.ActionPanel,{children:(0,Re.jsx)(re.Action.Push,{title:"Create Pull Request",target:(0,Re.jsx)(st,{})})})})}var j=require("@raycast/api"),pt=require("date-fns"),oa=require("react");var _e=require("react/jsx-runtime");function lt({pullRequest:e,viewer:i,mutateList:t,sortQuery:r,setSortQuery:a,showAuthor:o=!1}){let I=new Date(e.updatedAt),s=(0,oa.useMemo)(()=>ht(e),[e]),l=o?Le(e):null,c=fe(e),u=Ot(e.reviewDecision),d=[{text:(0,pt.format)(I,"MMM dd"),tooltip:`Updated: ${(0,pt.format)(I,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(d.unshift({text:{value:`${s}`,color:s>0?j.Color.PrimaryText:j.Color.SecondaryText},icon:j.Icon.Bubble}),d.unshift(u??{icon:{source:j.Icon.Circle,tintColor:j.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&d.unshift({tag:{value:"Auto-merge",color:j.Color.Yellow}}),e.commits.nodes){let h=e.commits.nodes[0]?.commit.statusCheckRollup?.state,P=h?Ve(h):null;P&&d.unshift(P)}l&&d.splice(d.length-1,0,{icon:l.icon,tooltip:`Author: ${l.text}`});let g=[`${e.number}`];return e.author?.login&&g.push(e.author.login),(0,_e.jsx)(j.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:c.icon,tooltip:`Status: ${c.text}`},keywords:g,accessories:d,actions:(0,_e.jsx)(Ue,{pullRequest:e,viewer:i,mutateList:t,sortQuery:r,setSortQuery:a,children:(0,_e.jsx)(j.Action.Push,{title:"Show Details",icon:j.Icon.Sidebar,target:(0,_e.jsx)(ve,{initialPullRequest:e,viewer:i,mutateList:t})})})},e.id)}var ne=require("@raycast/api");var Ae=require("react/jsx-runtime");function ct({setSelectedRepository:e,withAllRepositories:i=!0}){let{data:t}=Ge();return(0,Ae.jsxs)(ne.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:e,children:[i?(0,Ae.jsx)(ne.List.Dropdown.Item,{value:"",title:"All Repositories",icon:ne.Icon.List}):null,t&&t.length>0?(0,Ae.jsx)(ne.List.Dropdown.Section,{children:t.map(r=>(0,Ae.jsx)(ne.List.Dropdown.Item,{title:r.nameWithOwner,value:r.nameWithOwner,icon:{source:r.owner.avatarUrl,mask:ne.Image.Mask.Circle}},r.id))}):null]})}var ia=require("@raycast/api"),sa=require("@raycast/utils"),He=require("date-fns"),ua=require("lodash");function pa({repository:e,sortQuery:i,includeMentioned:t,includeAssigned:r,includeRecentlyClosed:a,includeReviewRequests:o,includeReviewed:I,includeDrafts:s,filterMode:l,repositoryList:c}){let{github:u}=U(),{data:d,...g}=(0,sa.useCachedPromise)(async(C,H,V,ue,J,R,T,q,y,D)=>{let le=`updated:>${(0,He.format)((0,He.subDays)(Date.now(),14),"yyyy-MM-dd")}`,te=q?"":"draft:false",Pe=Ht(y,D,C),{includeTeamReviewRequests:ya}=(0,ia.getPreferenceValues)(),yt=ya?"review-requested":"user-review-requested";return(await Promise.all([`is:pr author:@me archived:false is:open ${te}`,...J?[`is:pr author:@me archived:false is:closed ${le}`]:[],...V?[`is:pr assignee:@me archived:false is:open ${te}`]:[],...V&&J?[`is:pr assignee:@me archived:false is:closed ${le}`]:[],...ue?[`is:pr mentions:@me archived:false is:open ${te}`]:[],...ue&&J?[`is:pr mentions:@me archived:false is:closed ${le}`]:[],...R?[`is:pr ${yt}:@me archived:false is:open ${te}`]:[],...R&&J?[`is:pr ${yt}:@me archived:false is:closed ${le}`]:[],...T?[`is:pr reviewed-by:@me archived:false is:open ${te}`]:[],...T&&J?[`is:pr reviewed-by:@me archived:false is:closed ${le}`]:[]].map(Qe=>u.searchPullRequests({query:`${Qe} ${H} ${Pe}`,numberOfItems:20})))).map(Qe=>Qe.search.edges?.map($e=>$e?.node).filter($e=>$e!=null))},[e,i,r,t,a,o,I,s,l,c]),h,P,X,w,z,oe,G,Z,Se,be;if(d){let C=0;h=d[C++],a&&(P=d[C++]),r&&(X=d[C++],a&&(w=d[C++])),t&&(z=d[C++],a&&(oe=d[C++])),o&&(G=d[C++],a&&(Z=d[C++])),I&&(Se=d[C++],a&&(be=d[C++]))}let ie=(0,ua.uniqBy)([...P||[],...w||[],...oe||[],...Z||[],...be||[]],"id"),se=[];function Ie(C){let H=C?.filter(V=>!se.includes(V.id));return se.push(...H?.map(V=>V.id)??[]),H}return{data:[{type:"Open",pullRequests:h},{type:"Assigned",pullRequests:X},{type:"Mentioned",pullRequests:z},{type:"Review Requests",pullRequests:G},{type:"Reviewed",pullRequests:Se},{type:"Recently Closed",pullRequests:ie}].filter(C=>C.pullRequests&&C.pullRequests.length>0).map(C=>{let H=Ie(C.pullRequests),V=W(H?.length??0,"pull request",{withNumber:!0});return{...C,subtitle:V,pullRequests:H}}),...g}}var de=require("react/jsx-runtime");function Xr(){let e=ge(),[i,t]=(0,ca.useState)(null),[r,a]=(0,la.useCachedState)("sort-query",qt,{cacheNamespace:"github-my-pr"}),{includeAssigned:o,includeMentioned:I,includeReviewed:s,includeReviewRequests:l,includeRecentlyClosed:c,includeDrafts:u,repositoryFilterMode:d,repositoryList:g}=(0,he.getPreferenceValues)(),{data:h,isLoading:P,mutate:X}=pa({repository:i,sortQuery:r,includeAssigned:o,includeMentioned:I,includeRecentlyClosed:c,includeDrafts:u,includeReviewRequests:l,includeReviewed:s,filterMode:d,repositoryList:g?.split(",").map(w=>w.trim())||[]});return(0,de.jsxs)(he.List,{isLoading:P,searchBarPlaceholder:"Filter by title, number, or assignee",searchBarAccessory:(0,de.jsx)(ct,{setSelectedRepository:t}),children:[h.map(w=>(0,de.jsx)(he.List.Section,{title:w.type,subtitle:w.subtitle,children:w.pullRequests?.map(z=>(0,de.jsx)(lt,{showAuthor:w.type!=="Open",pullRequest:z,viewer:e,mutateList:X,sortQuery:r,setSortQuery:a},z.id))},w.type)),(0,de.jsx)(ut,{})]})}var Zr=ze(Xr);
