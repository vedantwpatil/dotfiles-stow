"use strict";var we=Object.create;var F=Object.defineProperty;var Be=Object.getOwnPropertyDescriptor;var Oe=Object.getOwnPropertyNames;var Le=Object.getPrototypeOf,Ve=Object.prototype.hasOwnProperty;var qe=(a,i)=>{for(var e in i)F(a,e,{get:i[e],enumerable:!0})},te=(a,i,e,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let t of Oe(i))!Ve.call(a,t)&&t!==e&&F(a,t,{get:()=>i[t],enumerable:!(r=Be(i,t))||r.enumerable});return a};var Ne=(a,i,e)=>(e=a!=null?we(Le(a)):{},te(i||!a||!a.__esModule?F(e,"default",{value:a,enumerable:!0}):e,a)),Fe=a=>te(F({},"__esModule",{value:!0}),a);var ua={};qe(ua,{IssueForm:()=>Te,default:()=>sa});module.exports=Fe(ua);var l=require("@raycast/api"),h=require("@raycast/utils"),ve=require("react");var pe=require("@octokit/rest"),le=require("@raycast/api"),ce=require("@raycast/utils"),ye=require("graphql-request");var s=Ne(require("graphql-tag")),O=s.default`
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
`,je=s.default`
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
  ${O}
`,f=s.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,L=s.default`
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
  ${f}
`,j=s.default`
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
  ${L}
  ${O}
  ${f}
`,ke=s.default`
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
  ${L}
  ${O}
  ${f}
`,ae=s.default`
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
`,re=s.default`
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
`,ne=s.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,ze=s.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,oe=s.default`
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
  ${L}
  ${ze}
`,ie=s.default`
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
  ${O}
  ${L}
  ${f}
`,Ge=s.default`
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
  ${O}
  ${L}
  ${f}
`,He=s.default`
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
`,se=s.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,K=s.default`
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
`,Qe=s.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,$e=s.default`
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
`,We=s.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ke=s.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ye=s.default`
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
  ${je}
`,Ze=s.default`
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
`,Xe=s.default`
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
  ${f}
`,Je=s.default`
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
`,et=s.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${ke}
`,tt=s.default`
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
  ${j}
`,at=s.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${j}
`,rt=s.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,nt=s.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ot=s.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,it=s.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,st=s.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ut=s.default`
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
  ${j}
`,pt=s.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${ae}
`,lt=s.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${re}
`,ct=s.default`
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
  ${ae}
  ${re}
`,yt=s.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${ne}
`,St=s.default`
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
  ${ne}
`,dt=s.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,It=s.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${oe}
`,bt=s.default`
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
  ${ie}
`,Mt=s.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ge}
`,gt=s.default`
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
  ${f}
`,mt=s.default`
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
`,Rt=s.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${He}
`,At=s.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Pt=s.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Et=s.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ct=s.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Dt=s.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,ft=s.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,xt=s.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Ut=s.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,_t=s.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,vt=s.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Tt=s.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,ht=s.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,wt=s.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Bt=s.default`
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
`,Ot=s.default`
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
  ${ie}
`,Lt=s.default`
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
  ${K}
`,Vt=s.default`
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
  ${K}
`,qt=s.default`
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
`,Nt=s.default`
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
`,Ft=s.default`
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
  ${se}
  ${f}
`,jt=s.default`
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
  ${se}
`,kt=s.default`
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
  ${j}
`,zt=s.default`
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
  ${Qe}
`,Gt=s.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ht=s.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Qt=s.default`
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
  ${K}
`,$t=s.default`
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
  ${f}
  ${oe}
`,Wt=s.default`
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
  ${f}
`,Kt=s.default`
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
`,Yt=(a,i,e,r)=>a();function ue(a,i=Yt){return{createLinkedBranch(e,r,t){return i(n=>a.request({document:$e,variables:e,requestHeaders:{...r,...n},signal:t}),"createLinkedBranch","mutation",e)},createRef(e,r,t){return i(n=>a.request({document:We,variables:e,requestHeaders:{...r,...n},signal:t}),"createRef","mutation",e)},deleteLinkedBranch(e,r,t){return i(n=>a.request({document:Ke,variables:e,requestHeaders:{...r,...n},signal:t}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,t){return i(n=>a.request({document:Ye,variables:e,requestHeaders:{...r,...n},signal:t}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,t){return i(n=>a.request({document:Ze,variables:e,requestHeaders:{...r,...n},signal:t}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,t){return i(n=>a.request({document:Xe,variables:e,requestHeaders:{...r,...n},signal:t}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,t){return i(n=>a.request({document:Je,variables:e,requestHeaders:{...r,...n},signal:t}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,t){return i(n=>a.request({document:et,variables:e,requestHeaders:{...r,...n},signal:t}),"issueDetails","query",e)},searchIssues(e,r,t){return i(n=>a.request({document:tt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchIssues","query",e)},issueByNumber(e,r,t){return i(n=>a.request({document:at,variables:e,requestHeaders:{...r,...n},signal:t}),"issueByNumber","query",e)},closeIssue(e,r,t){return i(n=>a.request({document:rt,variables:e,requestHeaders:{...r,...n},signal:t}),"closeIssue","mutation",e)},reopenIssue(e,r,t){return i(n=>a.request({document:nt,variables:e,requestHeaders:{...r,...n},signal:t}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,t){return i(n=>a.request({document:ot,variables:e,requestHeaders:{...r,...n},signal:t}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,t){return i(n=>a.request({document:it,variables:e,requestHeaders:{...r,...n},signal:t}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,t){return i(n=>a.request({document:st,variables:e,requestHeaders:{...r,...n},signal:t}),"addIssueToProject","mutation",e)},createIssue(e,r,t){return i(n=>a.request({document:ut,variables:e,requestHeaders:{...r,...n},signal:t}),"createIssue","mutation",e)},searchIssueMentions(e,r,t){return i(n=>a.request({document:pt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,t){return i(n=>a.request({document:lt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,t){return i(n=>a.request({document:ct,variables:e,requestHeaders:{...r,...n},signal:t}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,t){return i(n=>a.request({document:yt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,t){return i(n=>a.request({document:St,variables:e,requestHeaders:{...r,...n},signal:t}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,t){return i(n=>a.request({document:dt,variables:e,requestHeaders:{...r,...n},signal:t}),"changeProjectStatus","mutation",e)},projectDetails(e,r,t){return i(n=>a.request({document:It,variables:e,requestHeaders:{...r,...n},signal:t}),"projectDetails","query",e)},searchPullRequests(e,r,t){return i(n=>a.request({document:bt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchPullRequests","query",e)},pullRequestDetails(e,r,t){return i(n=>a.request({document:Mt,variables:e,requestHeaders:{...r,...n},signal:t}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,t){return i(n=>a.request({document:gt,variables:e,requestHeaders:{...r,...n},signal:t}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,t){return i(n=>a.request({document:mt,variables:e,requestHeaders:{...r,...n},signal:t}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,t){return i(n=>a.request({document:Rt,variables:e,requestHeaders:{...r,...n},signal:t}),"pullRequestCommits","query",e)},closePullRequest(e,r,t){return i(n=>a.request({document:At,variables:e,requestHeaders:{...r,...n},signal:t}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,t){return i(n=>a.request({document:Pt,variables:e,requestHeaders:{...r,...n},signal:t}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,t){return i(n=>a.request({document:Et,variables:e,requestHeaders:{...r,...n},signal:t}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,t){return i(n=>a.request({document:Ct,variables:e,requestHeaders:{...r,...n},signal:t}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,t){return i(n=>a.request({document:Dt,variables:e,requestHeaders:{...r,...n},signal:t}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,t){return i(n=>a.request({document:ft,variables:e,requestHeaders:{...r,...n},signal:t}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,t){return i(n=>a.request({document:xt,variables:e,requestHeaders:{...r,...n},signal:t}),"addPullRequestToProject","mutation",e)},requestReview(e,r,t){return i(n=>a.request({document:Ut,variables:e,requestHeaders:{...r,...n},signal:t}),"requestReview","mutation",e)},mergePullRequest(e,r,t){return i(n=>a.request({document:_t,variables:e,requestHeaders:{...r,...n},signal:t}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,t){return i(n=>a.request({document:vt,variables:e,requestHeaders:{...r,...n},signal:t}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,t){return i(n=>a.request({document:Tt,variables:e,requestHeaders:{...r,...n},signal:t}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,t){return i(n=>a.request({document:ht,variables:e,requestHeaders:{...r,...n},signal:t}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,t){return i(n=>a.request({document:wt,variables:e,requestHeaders:{...r,...n},signal:t}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,t){return i(n=>a.request({document:Bt,variables:e,requestHeaders:{...r,...n},signal:t}),"createPullRequest","mutation",e)},initPullRequest(e,r,t){return i(n=>a.request({document:Ot,variables:e,requestHeaders:{...r,...n},signal:t}),"initPullRequest","mutation",e)},searchRepositories(e,r,t){return i(n=>a.request({document:Lt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchRepositories","query",e)},myLatestRepositories(e,r,t){return i(n=>a.request({document:Vt,variables:e,requestHeaders:{...r,...n},signal:t}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,t){return i(n=>a.request({document:qt,variables:e,requestHeaders:{...r,...n},signal:t}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,t){return i(n=>a.request({document:Nt,variables:e,requestHeaders:{...r,...n},signal:t}),"commentsForPullRequest","query",e)},dataForRepository(e,r,t){return i(n=>a.request({document:Ft,variables:e,requestHeaders:{...r,...n},signal:t}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,t){return i(n=>a.request({document:jt,variables:e,requestHeaders:{...r,...n},signal:t}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,t){return i(n=>a.request({document:kt,variables:e,requestHeaders:{...r,...n},signal:t}),"repositoryIssues","query",e)},repositoryReleases(e,r,t){return i(n=>a.request({document:zt,variables:e,requestHeaders:{...r,...n},signal:t}),"repositoryReleases","query",e)},addStar(e,r,t){return i(n=>a.request({document:Gt,variables:e,requestHeaders:{...r,...n},signal:t}),"addStar","mutation",e)},removeStar(e,r,t){return i(n=>a.request({document:Ht,variables:e,requestHeaders:{...r,...n},signal:t}),"removeStar","mutation",e)},myStarredRepositories(e,r,t){return i(n=>a.request({document:Qt,variables:e,requestHeaders:{...r,...n},signal:t}),"myStarredRepositories","query",e)},getViewer(e,r,t){return i(n=>a.request({document:$t,variables:e,requestHeaders:{...r,...n},signal:t}),"getViewer","query",e)},getViewerStats(e,r,t){return i(n=>a.request({document:Wt,variables:e,requestHeaders:{...r,...n},signal:t}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,t){return i(n=>a.request({document:Kt,variables:e,requestHeaders:{...r,...n},signal:t}),"getViewerStatsDetails","query",e)}}}var Y=null,Z=null,Se=null,Zt=(0,le.getPreferenceValues)();function Xt({token:a,type:i}){let e=i==="personal"?`token ${a}`:`bearer ${a}`;Se=a,Y=ue(new ye.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),Z=new pe.Octokit({auth:a})}var de=ce.OAuthService.github({personalAccessToken:Zt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Xt});function C(){if(!Y||!Z)throw new Error("GitHub clients not initialized");return{github:Y,octokit:Z,token:Se}}var m=require("@raycast/api"),Pe=require("@raycast/utils"),Ee=require("date-fns");var Ie=require("@raycast/api"),Jt=require("lodash");var V=require("@raycast/api");function x(a){return a?{icon:{source:a.avatarUrl??V.Icon.Person,mask:V.Image.Mask.Circle},text:(a.name?a.name:a.login)??"-"}:{icon:V.Icon.Person,text:"Unknown"}}function k(a,i,{suffix:e="s",withNumber:r=!1}={}){let t=`${i}${a!==1?e:""}`;return r?`${a} ${t}`:t}var _=require("@raycast/api");function be(a){return a.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:_.Color.SecondaryText},text:"Closed as not planned",color:_.Color.Purple}:a.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:_.Color.Purple},text:"Closed as completed",color:_.Color.Purple}:a.closed?{icon:{source:"issue-closed.svg",tintColor:_.Color.Purple},text:"Closed",color:_.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:_.Color.Green},text:"Open",color:_.Color.Green}}function Me(a){return x(a.author)}var ge=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}];var me=require("@raycast/utils");function B(){let{github:a}=C(),{data:i}=(0,me.useCachedPromise)(async()=>(await a.getViewer()).viewer);return i}var o=require("@raycast/api"),z=require("@raycast/utils"),G=require("react");function P(a){return a?.response?.errors?a.response.errors[0].message:a instanceof Error?a.message:String(a)}var E=require("@raycast/api"),U=require("react/jsx-runtime"),Ae=({sortQuery:a,setSortQuery:i,data:e})=>i?(0,U.jsxs)(E.ActionPanel.Submenu,{title:"Sort by",icon:E.Icon.ArrowUp,shortcut:E.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:t})=>(0,U.jsx)(Re,{title:r,value:t,sortQuery:a??"",setSortQuery:i},t||"relevance")),e.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,U.jsx)(E.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:t})=>(0,U.jsx)(Re,{title:r,value:t,sortQuery:a??"",setSortQuery:i},t))})]}):(0,U.jsx)(U.Fragment,{}),Re=({title:a,value:i,sortQuery:e,setSortQuery:r})=>(0,U.jsx)(E.Action,{title:a,icon:e===i?{source:E.Icon.CheckCircle,tintColor:E.Color.Green}:E.Icon.Circle,onAction:()=>r(i)});var c=require("react/jsx-runtime");function X({issue:a,mutateList:i,mutateDetail:e,children:r,setSortQuery:t,sortQuery:n}){let{github:b}=C(),d=B();async function p(){i&&await i(),e&&await e()}async function S(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Reopening issue #${a.number}`}),await b.reopenIssue({nodeId:a.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${a.number} is now open`})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed reopening issue",message:P(u)})}}async function A(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing issue #${a.number} as completed`}),await b.closeIssue({nodeId:a.id,stateReason:"COMPLETED"}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${a.number} closed as completed`})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing issue as completed",message:P(u)})}}async function y(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing issue #${a.number} as not planned`}),await b.closeIssue({nodeId:a.id,stateReason:"NOT_PLANNED"}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${a.number} closed as not planned`})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing issue as not planned",message:P(u)})}}async function w(u){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Assigning to me"});let I=a.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await b.changeIssueAssignees({issueId:a.id,assigneeIds:[...I,u]}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Assigned to me"})}catch(I){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed assigning to me",message:P(I)})}}async function H(u){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Un-assigning from me"});let I=a.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await b.changeIssueAssignees({issueId:a.id,assigneeIds:I?.filter(g=>g!==u)}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Un-assigned from me"})}catch(I){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed un-assigning from me",message:P(I)})}}async function Q(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Creating branch for issue #${a.number}`});let u=a.repository.defaultBranchRef?.target?.oid;if(!u)throw new Error("Repository default branch commit SHA is unavailable");let g=(await b.createLinkedBranch({input:{issueId:a.id,oid:u}})).createLinkedBranch?.linkedBranch?.ref?.name;await p(),g&&await(0,o.showToast)({style:o.Toast.Style.Success,title:`${g} is created`,primaryAction:{title:"Copy Branch Name",shortcut:o.Keyboard.Shortcut.Common.Copy,onAction:()=>o.Clipboard.copy(g)}})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed creating a branch",message:P(u)})}}async function $(u,I){if(await(0,o.confirmAlert)({icon:o.Icon.Trash,title:"Delete the branch",message:`${I} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:o.Alert.ActionStyle.Destructive}}))try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Deleting a branch"}),await b.deleteLinkedBranch({input:{linkedBranchId:u}}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Deleted the branch"})}catch(g){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed deleting the branch",message:P(g)})}}let W=x(d),N=a.assignees.nodes?.some(u=>u?.isViewer),v=a.linkedBranches?.nodes?.length?a.linkedBranches.nodes[0]:null;return(0,c.jsxs)(o.ActionPanel,{title:`#${a.number} in ${a.repository.nameWithOwner}`,children:[r,(0,c.jsx)(o.Action.OpenInBrowser,{url:a.url}),(0,c.jsxs)(o.ActionPanel.Section,{children:[d?(0,c.jsx)(o.Action,{title:N?"Unassign from Me":"Assign to Me",icon:W.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>N?H(d.id):w(d.id)}):null,(0,c.jsx)(ea,{issue:a,mutate:p}),(0,c.jsx)(ta,{issue:a,mutate:p}),v?null:(0,c.jsx)(o.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>Q()}),(0,c.jsx)(aa,{issue:a,mutate:p})]}),(0,c.jsx)(o.ActionPanel.Section,{children:a.closed?(0,c.jsx)(o.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:o.Color.Green},onAction:S}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o.Action,{title:"Close Issue as Completed",style:o.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:o.Color.Red},onAction:A}),(0,c.jsx)(o.Action,{title:"Close Issue as Not Planned",style:o.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:o.Color.Red},onAction:y}),v?(0,c.jsx)(o.Action,{title:"Delete Issue Branch",style:o.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:o.Color.Red},onAction:()=>$(v?.id||"",v.ref?.name??"")}):null]})}),(0,c.jsxs)(o.ActionPanel.Section,{children:[(0,c.jsx)(o.Action.CopyToClipboard,{content:a.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,c.jsx)(o.Action.CopyToClipboard,{content:a.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,c.jsx)(o.Action.CopyToClipboard,{content:a.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,c.jsx)(o.Action.CopyToClipboard,{content:`[${a.title}](${a.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),v?.ref?.name?(0,c.jsx)(o.Action.CopyToClipboard,{content:v.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,c.jsxs)(o.ActionPanel.Section,{children:[(0,c.jsx)(Ae,{data:ge,sortQuery:n,setSortQuery:t}),(0,c.jsx)(o.Action,{icon:o.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:o.Keyboard.Shortcut.Common.Refresh})]})]})}function ea({issue:a,mutate:i}){let{github:e}=C(),[r,t]=(0,G.useState)(!1),{data:n,isLoading:b}=(0,z.useCachedPromise)(async p=>e.repositoryCollaboratorsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[a],{execute:r});async function d({id:p,text:S}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding assignee",message:S});let A=n?.repository?.issue?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await e.changeIssueAssignees({issueId:a.id,assigneeIds:[...A,p]}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added assignee",message:S})}catch(A){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding assignee",message:P(A)})}}return(0,c.jsx)(o.ActionPanel.Submenu,{title:"Add Assignee",icon:o.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>t(!0),children:b?(0,c.jsx)(o.Action,{title:"Loading\u2026"}):n?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let S=x(p);return(0,c.jsx)(o.Action,{title:S.text,icon:S.icon,onAction:()=>d({id:p.id,text:S.text})},p.id)})})}function ta({issue:a,mutate:i}){let{github:e}=C(),[r,t]=(0,G.useState)(!1),{data:n,isLoading:b}=(0,z.useCachedPromise)(async p=>e.repositoryProjectsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[a],{execute:r});async function d({id:p,text:S}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding to project",message:S}),await e.addIssueToProject({issueId:a.id,projectId:p}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added to project",message:S})}catch(A){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding to project",message:P(A)})}}return(0,c.jsx)(o.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>t(!0),children:b?(0,c.jsx)(o.Action,{title:"Loading\u2026"}):n?.repository?.projectsV2.nodes?.map(p=>p?(0,c.jsx)(o.Action,{title:p.title,onAction:()=>d({id:p.id,text:p.title})},p.id):null)})}function aa({issue:a,mutate:i}){let{github:e}=C(),[r,t]=(0,G.useState)(!1),{data:n,isLoading:b}=(0,z.useCachedPromise)(async S=>e.milestonesForRepository({owner:S.repository.owner.login,name:S.repository.name}),[a],{execute:r});async function d(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Removing milestone"}),await e.changeIssueMilestone({issueId:a.id,milestoneId:null}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Removed milestone"})}catch(S){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed removing milestone",message:P(S)})}}async function p({id:S,text:A}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Setting milestone",message:A}),await e.changeIssueMilestone({issueId:a.id,milestoneId:S}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Milestone set",message:A})}catch(y){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed setting milestone",message:P(y)})}}return(0,c.jsx)(o.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>t(!0),children:b?(0,c.jsx)(o.Action,{title:"Loading\u2026"}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o.Action,{title:"No Milestone",onAction:()=>d()}),n?.repository?.milestones?.nodes?.map(S=>S?(0,c.jsx)(o.Action,{title:S.title,onAction:()=>p({id:S.id,text:S.title}),autoFocus:a.milestone?.id===S.id},S.id):null)]})})}var R=require("react/jsx-runtime");function J({initialIssue:a,mutateList:i}){let{github:e}=C(),r=B(),{data:t,isLoading:n,mutate:b}=(0,Pe.useCachedPromise)(async y=>(await e.issueDetails({nodeId:y})).node,[a.id],{initialData:a}),d=`# ${t.title}`;t?.body&&(d+=`

${t.body}`);let p=be(t),S=Me(t),A=t.linkedBranches.nodes?.length?t.linkedBranches.nodes[0]?.ref?.name:null;return(0,R.jsx)(m.Detail,{isLoading:n,markdown:d,navigationTitle:`#${t.number}`,metadata:(0,R.jsxs)(m.Detail.Metadata,{children:[(0,R.jsx)(m.Detail.Metadata.Label,{title:"Repository",text:t.repository.nameWithOwner}),(0,R.jsx)(m.Detail.Metadata.TagList,{title:"Status",children:(0,R.jsx)(m.Detail.Metadata.TagList.Item,{...p})}),A?(0,R.jsx)(m.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:m.Color.PrimaryText},text:A}):null,t.updatedAt?(0,R.jsx)(m.Detail.Metadata.Label,{title:"Updated",text:(0,Ee.format)(new Date(t.updatedAt),"dd MMM")}):null,(0,R.jsx)(m.Detail.Metadata.Label,{title:"Author",...S}),t.assignees&&t.assignees.totalCount>0?(0,R.jsx)(m.Detail.Metadata.TagList,{title:k(t.assignees.totalCount,"Assignee"),children:t.assignees.nodes?.map(y=>{if(!y)return null;let w=x(y);return(0,R.jsx)(m.Detail.Metadata.TagList.Item,{...w},y.id)})}):null,t.labels&&t.labels.totalCount>0?(0,R.jsx)(m.Detail.Metadata.TagList,{title:k(t.labels.totalCount,"Label"),children:t.labels.nodes?.map(y=>y?(0,R.jsx)(m.Detail.Metadata.TagList.Item,{text:y.name,color:y.color},y.id):null)}):null,t.projectsV2&&t.projectsV2.totalCount>0?(0,R.jsx)(m.Detail.Metadata.TagList,{title:k(t.projectsV2.totalCount,"Project"),children:t.projectsV2.nodes?.map(y=>y?(0,R.jsx)(m.Detail.Metadata.TagList.Item,{text:y.title},y.id):null)}):null,t.milestone?(0,R.jsx)(m.Detail.Metadata.Label,{title:"Milestone",text:t.milestone.title}):null]}),actions:(0,R.jsx)(X,{issue:t,viewer:r,mutateList:i,mutateDetail:b})})}var Ce=require("@raycast/utils");var De=(0,Ce.withAccessToken)(de);var Ue=require("@raycast/utils");var ee=require("node:child_process");var xe=require("node:util"),D=require("@raycast/api"),ra=require("@raycast/utils");var br=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:D.Color.PrimaryText},shortcut:D.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:D.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:D.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:D.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:D.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:D.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:D.Color.PrimaryText}}];var na=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],oa=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],ia=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Mr=na[0].value,gr=oa[0].value,mr=ia[0].value;var Rr=(0,xe.promisify)(ee.execFile);var q="\x1B",fe="\x07",Ar=new RegExp(`${q}][^${fe}${q}]*(?:${fe}|${q}\\\\)`,"g"),Pr=new RegExp(`${q}\\[[0-9;?]*[A-Za-z]`,"g"),Er=new RegExp(`${q}\\([0-9A-Za-z]`,"g");function _e(){let{github:a}=C(),r=["user:@me",...B()?.organizations?.nodes?.flatMap(t=>t?.login?[`org:${t.login}`]:[])??[]].join(" ");return(0,Ue.useCachedPromise)(async t=>{let b=(await Promise.allSettled(t.split(" ").map(d=>a.searchRepositories({query:`${d} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(d=>d.status==="fulfilled"?d.value.search.nodes:[]);return[...new Map(b.map(d=>[d.id,d])).values()].sort((d,p)=>new Date(p.updatedAt).getTime()-new Date(d.updatedAt).getTime())},[r])}var M=require("react/jsx-runtime");function Te({draftValues:a}){let{push:i}=(0,l.useNavigation)(),{data:e}=_e(),{github:r}=C(),{openInBrowserAfterCreate:t}=(0,l.getPreferenceValues)(),{handleSubmit:n,itemProps:b,values:d,setValue:p,reset:S,focus:A}=(0,h.useForm)({async onSubmit(u){let I=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"});try{let T=(await r.createIssue({repositoryId:u.repository,title:u.title,body:u.description,assigneeIds:u.assignees,labelIds:u.labels,milestoneId:u.milestone||null,issueTypeId:u.issueType||null}))?.createIssue?.issue;if(T&&(await Promise.all(u.projects.map(he=>r.addIssueToProject({issueId:T.id,projectId:he}))),I.style=l.Toast.Style.Success,I.title="Created issue",I.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:()=>i((0,M.jsx)(J,{initialIssue:T}))},I.secondaryAction={title:"Copy URL",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(T.url)},t))try{await(0,l.open)(T.url)}catch{}S({title:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:"",issueType:""}),A("repository")}catch(g){I.style=l.Toast.Style.Failure,I.title="Failed creating issue",I.message=P(g)}},initialValues:{repository:a?.repository??"",title:a?.title??"",description:a?.description??"",reviewers:a?.reviewers??[],assignees:a?.assignees??[],labels:a?.labels??[],projects:a?.projects??[],milestone:a?.milestone??"",issueType:a?.issueType??""},validation:{repository:h.FormValidation.Required,title:h.FormValidation.Required}}),{data:y}=(0,h.useCachedPromise)(u=>{let I=e?.find(g=>g.id===u);return I?r.dataForRepository({owner:I.owner.login,name:I.name}):Promise.resolve(null)},[d.repository],{execute:!!d.repository}),w=y?.repository?.collaborators?.nodes,H=y?.repository?.labels?.nodes,Q=y?.repository?.projectsV2?.nodes??[],$=y?.repository?.owner?.__typename==="Organization"?y.repository.owner.projectsV2?.nodes??[]:[],W=[...Q,...$].filter((u,I,g)=>u?g.findIndex(T=>T?.id===u.id)===I:!1),N=y?.repository?.milestones?.nodes,v=y?.repository?.issueTypes?.nodes?.filter(u=>u&&u.isEnabled);return(0,ve.useEffect)(()=>{p("description",""),p("assignees",[]),p("labels",[]),p("projects",[]),p("milestone",""),p("issueType","")},[d.repository]),(0,M.jsxs)(l.Form,{actions:(0,M.jsx)(l.ActionPanel,{children:(0,M.jsx)(l.Action.SubmitForm,{onSubmit:n,title:"Create Issue"})}),enableDrafts:!0,children:[(0,M.jsx)(l.Form.Dropdown,{...b.repository,title:"Repository",storeValue:!0,children:e?.map(u=>(0,M.jsx)(l.Form.Dropdown.Item,{title:u.nameWithOwner,value:u.id,icon:{source:u.owner.avatarUrl,mask:l.Image.Mask.Circle}},u.id))}),(0,M.jsx)(l.Form.Separator,{}),(0,M.jsx)(l.Form.TextField,{...b.title,title:"Title",placeholder:"Issue title"}),(0,M.jsx)(l.Form.TextArea,{...b.description,placeholder:"Issue description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,M.jsx)(l.Form.TagPicker,{...b.assignees,title:"Assignees",children:w?.map(u=>{if(!u)return null;let I=x(u);return(0,M.jsx)(l.Form.TagPicker.Item,{icon:I.icon,title:I.text,value:u.id},u.id)})}),(0,M.jsx)(l.Form.TagPicker,{...b.labels,title:"Labels",children:H?.map(u=>u?(0,M.jsx)(l.Form.TagPicker.Item,{title:u.name,value:u.id,icon:{source:l.Icon.Dot,tintColor:u.color}},u.id):null)}),(0,M.jsx)(l.Form.TagPicker,{...b.projects,title:"Projects",children:W?.map(u=>u?(0,M.jsx)(l.Form.TagPicker.Item,{title:u.title,value:u.id},u.id):null)}),(0,M.jsxs)(l.Form.Dropdown,{...b.issueType,title:"Issue Type",children:[(0,M.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),v?.map(u=>u?(0,M.jsx)(l.Form.Dropdown.Item,{icon:{source:l.Icon.Dot,tintColor:u.color},title:u.name,value:u.id},u.id):null)]}),(0,M.jsxs)(l.Form.Dropdown,{...b.milestone,title:"Milestone",children:[(0,M.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),N?.map(u=>u?(0,M.jsx)(l.Form.Dropdown.Item,{title:u.title,value:u.id},u.id):null)]})]})}var sa=De(Te);0&&(module.exports={IssueForm});
