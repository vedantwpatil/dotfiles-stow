"use strict";var pa=Object.create;var De=Object.defineProperty;var la=Object.getOwnPropertyDescriptor;var ca=Object.getOwnPropertyNames;var ya=Object.getPrototypeOf,da=Object.prototype.hasOwnProperty;var Sa=(e,o)=>{for(var t in o)De(e,t,{get:o[t],enumerable:!0})},yt=(e,o,t,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of ca(o))!da.call(e,a)&&a!==t&&De(e,a,{get:()=>o[a],enumerable:!(r=la(o,a))||r.enumerable});return e};var He=(e,o,t)=>(t=e!=null?pa(ya(e)):{},yt(o||!e||!e.__esModule?De(t,"default",{value:e,enumerable:!0}):t,e)),ba=e=>yt(De({},"__esModule",{value:!0}),e);var Xr={};Sa(Xr,{default:()=>Yr});module.exports=ba(Xr);var Ae=require("@raycast/api"),Le=require("@raycast/utils"),sa=require("lodash"),ct=require("react");var Rt=require("@octokit/rest"),At=require("@raycast/api"),Pt=require("@raycast/utils"),Et=require("graphql-request");var u=He(require("graphql-tag")),de=u.default`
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
`,Ia=u.default`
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
  ${de}
`,G=u.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Se=u.default`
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
  ${G}
`,xe=u.default`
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
  ${Se}
  ${de}
  ${G}
`,ga=u.default`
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
  ${Se}
  ${de}
  ${G}
`,dt=u.default`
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
`,St=u.default`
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
`,bt=u.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Ma=u.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,It=u.default`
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
  ${Se}
  ${Ma}
`,gt=u.default`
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
  ${de}
  ${Se}
  ${G}
`,ma=u.default`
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
  ${de}
  ${Se}
  ${G}
`,Ra=u.default`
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
`,Mt=u.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Qe=u.default`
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
`,Aa=u.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Pa=u.default`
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
`,Ea=u.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ca=u.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,fa=u.default`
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
  ${Ia}
`,Da=u.default`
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
`,xa=u.default`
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
  ${G}
`,Ua=u.default`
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
`,_a=u.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${ga}
`,va=u.default`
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
  ${xe}
`,ha=u.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${xe}
`,Ta=u.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,wa=u.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Oa=u.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ba=u.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,qa=u.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,La=u.default`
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
  ${xe}
`,Va=u.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${dt}
`,Na=u.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${St}
`,Fa=u.default`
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
  ${dt}
  ${St}
`,ja=u.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${bt}
`,ka=u.default`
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
  ${bt}
`,za=u.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Ga=u.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${It}
`,Ha=u.default`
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
  ${gt}
`,Qa=u.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${ma}
`,$a=u.default`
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
  ${G}
`,Wa=u.default`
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
`,Ka=u.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Ra}
`,Ya=u.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Xa=u.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ja=u.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Za=u.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,er=u.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,tr=u.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ar=u.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,rr=u.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,nr=u.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,or=u.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ir=u.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,sr=u.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ur=u.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pr=u.default`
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
`,lr=u.default`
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
  ${gt}
`,cr=u.default`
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
  ${Qe}
`,yr=u.default`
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
  ${Qe}
`,dr=u.default`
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
`,Sr=u.default`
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
`,br=u.default`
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
  ${Mt}
  ${G}
`,Ir=u.default`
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
  ${Mt}
`,gr=u.default`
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
  ${xe}
`,Mr=u.default`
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
  ${Aa}
`,mr=u.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Rr=u.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ar=u.default`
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
  ${Qe}
`,Pr=u.default`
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
  ${G}
  ${It}
`,Er=u.default`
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
  ${G}
`,Cr=u.default`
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
`,fr=(e,o,t,r)=>e();function mt(e,o=fr){return{createLinkedBranch(t,r,a){return o(n=>e.request({document:Pa,variables:t,requestHeaders:{...r,...n},signal:a}),"createLinkedBranch","mutation",t)},createRef(t,r,a){return o(n=>e.request({document:Ea,variables:t,requestHeaders:{...r,...n},signal:a}),"createRef","mutation",t)},deleteLinkedBranch(t,r,a){return o(n=>e.request({document:Ca,variables:t,requestHeaders:{...r,...n},signal:a}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,a){return o(n=>e.request({document:fa,variables:t,requestHeaders:{...r,...n},signal:a}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,a){return o(n=>e.request({document:Da,variables:t,requestHeaders:{...r,...n},signal:a}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,a){return o(n=>e.request({document:xa,variables:t,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,a){return o(n=>e.request({document:Ua,variables:t,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,a){return o(n=>e.request({document:_a,variables:t,requestHeaders:{...r,...n},signal:a}),"issueDetails","query",t)},searchIssues(t,r,a){return o(n=>e.request({document:va,variables:t,requestHeaders:{...r,...n},signal:a}),"searchIssues","query",t)},issueByNumber(t,r,a){return o(n=>e.request({document:ha,variables:t,requestHeaders:{...r,...n},signal:a}),"issueByNumber","query",t)},closeIssue(t,r,a){return o(n=>e.request({document:Ta,variables:t,requestHeaders:{...r,...n},signal:a}),"closeIssue","mutation",t)},reopenIssue(t,r,a){return o(n=>e.request({document:wa,variables:t,requestHeaders:{...r,...n},signal:a}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,a){return o(n=>e.request({document:Oa,variables:t,requestHeaders:{...r,...n},signal:a}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,a){return o(n=>e.request({document:Ba,variables:t,requestHeaders:{...r,...n},signal:a}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,a){return o(n=>e.request({document:qa,variables:t,requestHeaders:{...r,...n},signal:a}),"addIssueToProject","mutation",t)},createIssue(t,r,a){return o(n=>e.request({document:La,variables:t,requestHeaders:{...r,...n},signal:a}),"createIssue","mutation",t)},searchIssueMentions(t,r,a){return o(n=>e.request({document:Va,variables:t,requestHeaders:{...r,...n},signal:a}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,a){return o(n=>e.request({document:Na,variables:t,requestHeaders:{...r,...n},signal:a}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,a){return o(n=>e.request({document:Fa,variables:t,requestHeaders:{...r,...n},signal:a}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,a){return o(n=>e.request({document:ja,variables:t,requestHeaders:{...r,...n},signal:a}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,a){return o(n=>e.request({document:ka,variables:t,requestHeaders:{...r,...n},signal:a}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,a){return o(n=>e.request({document:za,variables:t,requestHeaders:{...r,...n},signal:a}),"changeProjectStatus","mutation",t)},projectDetails(t,r,a){return o(n=>e.request({document:Ga,variables:t,requestHeaders:{...r,...n},signal:a}),"projectDetails","query",t)},searchPullRequests(t,r,a){return o(n=>e.request({document:Ha,variables:t,requestHeaders:{...r,...n},signal:a}),"searchPullRequests","query",t)},pullRequestDetails(t,r,a){return o(n=>e.request({document:Qa,variables:t,requestHeaders:{...r,...n},signal:a}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,a){return o(n=>e.request({document:$a,variables:t,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,a){return o(n=>e.request({document:Wa,variables:t,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,a){return o(n=>e.request({document:Ka,variables:t,requestHeaders:{...r,...n},signal:a}),"pullRequestCommits","query",t)},closePullRequest(t,r,a){return o(n=>e.request({document:Ya,variables:t,requestHeaders:{...r,...n},signal:a}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,a){return o(n=>e.request({document:Xa,variables:t,requestHeaders:{...r,...n},signal:a}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,a){return o(n=>e.request({document:Ja,variables:t,requestHeaders:{...r,...n},signal:a}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,a){return o(n=>e.request({document:Za,variables:t,requestHeaders:{...r,...n},signal:a}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,a){return o(n=>e.request({document:er,variables:t,requestHeaders:{...r,...n},signal:a}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,a){return o(n=>e.request({document:tr,variables:t,requestHeaders:{...r,...n},signal:a}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,a){return o(n=>e.request({document:ar,variables:t,requestHeaders:{...r,...n},signal:a}),"addPullRequestToProject","mutation",t)},requestReview(t,r,a){return o(n=>e.request({document:rr,variables:t,requestHeaders:{...r,...n},signal:a}),"requestReview","mutation",t)},mergePullRequest(t,r,a){return o(n=>e.request({document:nr,variables:t,requestHeaders:{...r,...n},signal:a}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,a){return o(n=>e.request({document:or,variables:t,requestHeaders:{...r,...n},signal:a}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,a){return o(n=>e.request({document:ir,variables:t,requestHeaders:{...r,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,a){return o(n=>e.request({document:sr,variables:t,requestHeaders:{...r,...n},signal:a}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,a){return o(n=>e.request({document:ur,variables:t,requestHeaders:{...r,...n},signal:a}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,a){return o(n=>e.request({document:pr,variables:t,requestHeaders:{...r,...n},signal:a}),"createPullRequest","mutation",t)},initPullRequest(t,r,a){return o(n=>e.request({document:lr,variables:t,requestHeaders:{...r,...n},signal:a}),"initPullRequest","mutation",t)},searchRepositories(t,r,a){return o(n=>e.request({document:cr,variables:t,requestHeaders:{...r,...n},signal:a}),"searchRepositories","query",t)},myLatestRepositories(t,r,a){return o(n=>e.request({document:yr,variables:t,requestHeaders:{...r,...n},signal:a}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,a){return o(n=>e.request({document:dr,variables:t,requestHeaders:{...r,...n},signal:a}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,a){return o(n=>e.request({document:Sr,variables:t,requestHeaders:{...r,...n},signal:a}),"commentsForPullRequest","query",t)},dataForRepository(t,r,a){return o(n=>e.request({document:br,variables:t,requestHeaders:{...r,...n},signal:a}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,a){return o(n=>e.request({document:Ir,variables:t,requestHeaders:{...r,...n},signal:a}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,a){return o(n=>e.request({document:gr,variables:t,requestHeaders:{...r,...n},signal:a}),"repositoryIssues","query",t)},repositoryReleases(t,r,a){return o(n=>e.request({document:Mr,variables:t,requestHeaders:{...r,...n},signal:a}),"repositoryReleases","query",t)},addStar(t,r,a){return o(n=>e.request({document:mr,variables:t,requestHeaders:{...r,...n},signal:a}),"addStar","mutation",t)},removeStar(t,r,a){return o(n=>e.request({document:Rr,variables:t,requestHeaders:{...r,...n},signal:a}),"removeStar","mutation",t)},myStarredRepositories(t,r,a){return o(n=>e.request({document:Ar,variables:t,requestHeaders:{...r,...n},signal:a}),"myStarredRepositories","query",t)},getViewer(t,r,a){return o(n=>e.request({document:Pr,variables:t,requestHeaders:{...r,...n},signal:a}),"getViewer","query",t)},getViewerStats(t,r,a){return o(n=>e.request({document:Er,variables:t,requestHeaders:{...r,...n},signal:a}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,a){return o(n=>e.request({document:Cr,variables:t,requestHeaders:{...r,...n},signal:a}),"getViewerStatsDetails","query",t)}}}var $e=null,We=null,Ct=null,Dr=(0,At.getPreferenceValues)();function xr({token:e,type:o}){let t=o==="personal"?`token ${e}`:`bearer ${e}`;Ct=e,$e=mt(new Et.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),We=new Rt.Octokit({auth:e})}var ft=Pt.OAuthService.github({personalAccessToken:Dr.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:xr});function D(){if(!$e||!We)throw new Error("GitHub clients not initialized");return{github:$e,octokit:We,token:Ct}}var Z=require("@raycast/api"),Ur=He(require("react")),xt=require("react/jsx-runtime");function _r(e){let o=e.min||1,t=e.max||100,r=e.default||10,n=(0,Z.getPreferenceValues)()[e.name]||"",b=Number(n);return isNaN(b)||b<o||b>t?r:b}function Dt(){return Math.min(_r({name:"numberOfResults",default:50}),25)}var X=require("@raycast/api");var I=require("@raycast/api"),k=require("@raycast/utils"),ne=require("react");var P=require("@raycast/api"),ea=require("@raycast/utils"),ta=require("date-fns");var M=require("@raycast/api"),_t=require("lodash");function Ue(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var be=require("@raycast/api");function q(e){return e?{icon:{source:e.avatarUrl??be.Icon.Person,mask:be.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:be.Icon.Person,text:"Unknown"}}function _e(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let o=e;throw new Error(`Unknown merge method: ${o}`)}}}function Ie(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:M.Color.Purple},text:"Merged",color:M.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:M.Color.Red},text:"Closed",color:M.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:M.Color.SecondaryText},text:"Draft",color:M.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:M.Color.Orange},text:"In Merge Queue",color:M.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:M.Color.Green},text:"Open",color:M.Color.Green}}function ve(e){return q(e.author)}function vt(e){let o=e.reviewRequests?.nodes?.map(r=>{let a=r?.requestedReviewer;if(a){let n;"userName"in a&&(n=a.userName),"teamName"in a&&(n=a.teamName);let b;"githubUsername"in a&&(b=a.githubUsername);let s;return"userAvatarURL"in a&&(s=a.userAvatarURL),"teamAvatarURL"in a&&(s=a.teamAvatarURL),{id:"id"in a?a.id:"",...q({name:n,login:b,avatarUrl:s})}}}),t=(0,_t.uniqBy)(e.reviews?.nodes?.map(r=>({id:r?.author?.id,...q(r?.author)})),"id");return[...o??[],...t??[]]}function ht(e){let o=e.comments.totalCount,t=e.reviews?.nodes?.reduce((a,n)=>a+(n?.bodyText===""?0:1),0)??0,r=e.reviewThreads.nodes?.map(a=>a?.comments.totalCount??0).reduce((a,n)=>a+n,0)??0;return o+t+r}function he(e){let o=Ue(e);return o?{icon:M.Icon[o.icon],tooltip:`Checks: ${o.text}`}:null}function Tt(e){switch(e){case"added":return{icon:{source:M.Icon.PlusCircle,tintColor:M.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:M.Icon.MinusCircle,tintColor:M.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:M.Icon.ArrowRight,tintColor:M.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:M.Icon.CopyClipboard,tintColor:M.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:M.Icon.Circle,tintColor:M.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:M.Icon.Pencil,tintColor:M.Color.Orange},tooltip:"Changed"};default:return{icon:{source:M.Icon.Pencil,tintColor:M.Color.Orange},tooltip:"Modified"}}}var Ke=400;function wt(e){let o=e.split(`
`);return o.length<=Ke?{patch:e,remainingLines:0}:{patch:o.slice(0,Ke).join(`
`),remainingLines:o.length-Ke}}function Ot(e){switch(e){case"REVIEW_REQUIRED":return{icon:{source:M.Icon.Eye,tintColor:M.Color.Yellow},tooltip:"Review required"};case"CHANGES_REQUESTED":return{icon:{source:M.Icon.Pencil,tintColor:M.Color.Orange},tooltip:"Changes requested"};case"APPROVED":return{icon:{source:M.Icon.CheckCircle,tintColor:M.Color.Green},tooltip:"Approved"};default:return null}}var Bt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],qt="sort:updated-desc";function Lt(e){return[...new Map(e.map(o=>[o.id,o])).values()]}function H(e,o,{suffix:t="s",withNumber:r=!1}={}){let a=`${o}${e!==1?t:""}`;return r?`${e} ${a}`:a}var Vt=require("@raycast/utils");function ee(){let{github:e}=D(),{data:o}=(0,Vt.useCachedPromise)(async()=>(await e.getViewer()).viewer);return o}var i=require("@raycast/api"),le=require("@raycast/utils"),pe=require("react");function C(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var x=require("@raycast/api"),Te=require("@raycast/utils");var Q=require("react/jsx-runtime");function Ye({pullRequest:e,mutate:o}){let{github:t}=D(),{pop:r}=(0,x.useNavigation)(),{handleSubmit:a,itemProps:n}=(0,Te.useForm)({async onSubmit(b){try{await(0,x.showToast)({style:x.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:b.comment,event:b.event}),await o(),r(),await(0,x.showToast)({style:x.Toast.Style.Success,title:"Review added"})}catch(s){await(0,x.showToast)({style:x.Toast.Style.Failure,title:"Failed to add review",message:C(s)})}},validation:{comment:Te.FormValidation.Required}});return(0,Q.jsxs)(x.Form,{actions:(0,Q.jsx)(x.ActionPanel,{children:(0,Q.jsx)(x.Action.SubmitForm,{title:"Submit",icon:x.Icon.Plus,onSubmit:a})}),children:[(0,Q.jsx)(x.Form.TextArea,{...n.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,Q.jsxs)(x.Form.Dropdown,{...n.event,title:"Review Type",children:[(0,Q.jsx)(x.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,Q.jsx)(x.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,Q.jsx)(x.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var Qt=require("node:child_process"),tt=require("node:fs"),$t=He(require("node:path")),Wt=require("node:util"),m=require("@raycast/api"),re=require("@raycast/utils");var Ze=require("node:child_process");var Ft=require("node:util"),L=require("@raycast/api"),vr=require("@raycast/utils");function Xe(e){return[...e.userLogin?[`user:${e.userLogin}`]:[],...(e.orgLogins??[]).filter(t=>!!t).map(t=>`org:${t}`)].join(" ")}var Bn=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:L.Color.PrimaryText},shortcut:L.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:L.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:L.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:L.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:L.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:L.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:L.Color.PrimaryText}}];var hr=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Tr=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],wr=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],qn=hr[0].value,Ln=Tr[0].value,Vn=wr[0].value;var jt=["git","gh"],kt={git:"Git",gh:"GitHub CLI"};var zt=(e,o,t)=>{let r=t?.gitFlags??[],a=t?.targetDir??"",n=["clone",...r,et(e,o)];return a&&n.push(a),n},Gt=(e,o)=>{let t=o?.gitFlags??[],r=o?.targetDir??"",a=["repo","clone",e];return r&&a.push(r),t.length>0&&a.push("--",...t),a},Je=(0,Ft.promisify)(Ze.execFile),Or=["/gh","\\gh","/gh.exe","\\gh.exe"],ge="\x1B",Nt="\x07",Br=new RegExp(`${ge}][^${Nt}${ge}]*(?:${Nt}|${ge}\\\\)`,"g"),qr=new RegExp(`${ge}\\[[0-9;?]*[A-Za-z]`,"g"),Lr=new RegExp(`${ge}\\([0-9A-Za-z]`,"g");function Vr(e){let o=e.replace(Br,"").replace(qr,"").replace(Lr,"");for(let t of o.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&Or.some(a=>r.endsWith(a)))return r}}async function Nr(){let e=process.env.SHELL;if(e)for(let o of["-l","-i"])try{let{stdout:t}=await Je(e,[o,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=Vr(t.toString());if(r)return r}catch{}return"gh"}async function Ht(){let e=await Nr();try{await Je(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Je(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var et=(e,o)=>o==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;var Y=require("react/jsx-runtime");function we(e){return{title:"Copy Error",onAction:()=>m.Clipboard.copy(e)}}function at({pullRequest:e}){let{repositoryCloneProtocol:o}=(0,m.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,re.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(a){let n=e.repository.name,b=e.repository.nameWithOwner,s=$t.default.join(a.clonePath[0],n),l=(0,Wt.promisify)(Qt.execFile);try{await(0,m.showToast)({title:`Checking out PR #${e.number}`,style:m.Toast.Style.Animated});let c;if(a.checkoutTool==="gh"){let p=await Ht();if(!p.available){let S=p.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,re.showFailureToast)(S,{title:p.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:we(S)});return}(0,tt.existsSync)(s)||(await(0,m.showToast)({title:`Cloning ${b}`,message:`to ${s}`,style:m.Toast.Style.Animated}),await l(p.executable,Gt(b,{targetDir:s}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${s}`,style:m.Toast.Style.Animated}),await l(p.executable,["pr","checkout",String(e.number),"--repo",b],{cwd:s}),c=`Checked out PR #${e.number} in ${n}`}else{(0,tt.existsSync)(s)||(await(0,m.showToast)({title:`Cloning ${b}`,message:`to ${s}`,style:m.Toast.Style.Animated}),await l("git",zt(b,o,{targetDir:s}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${s}`,style:m.Toast.Style.Animated});let p=et(b,o);await l("git",["fetch",p,`refs/pull/${e.number}/head`],{cwd:s}),await l("git",["switch","--detach","FETCH_HEAD"],{cwd:s}),c=`Checked out PR #${e.number} (detached HEAD)`}await(0,m.open)(s),await(0,m.popToRoot)(),await(0,m.showHUD)(c)}catch(c){let p=c instanceof Error?c.message:String(c);if(p.includes("Repository not found")){await(0,re.showFailureToast)(c,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:we(p)});return}if(p.includes("already exists")){await(0,re.showFailureToast)(c,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:we(p)});return}await(0,re.showFailureToast)(c,{title:"Failed checking out pull request",primaryAction:we(p)})}}});return(0,Y.jsxs)(m.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,Y.jsx)(m.ActionPanel,{children:(0,Y.jsx)(m.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,Y.jsx)(m.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,Y.jsx)(m.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Y.jsx)(m.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:jt.map(a=>(0,Y.jsx)(m.Form.Dropdown.Item,{value:a,title:kt[a]},a))})]})}var h=require("@raycast/api"),Kt=require("@raycast/utils"),Oe=require("date-fns");var j=require("react/jsx-runtime");function rt({pullRequest:e}){let{github:o}=D(),{data:t,isLoading:r,pagination:a}=(0,Kt.useCachedPromise)(b=>async({cursor:s})=>{let c=(await o.pullRequestCommits({nodeId:b.id,numberOfItems:25,before:s})).node,p=c.commits.nodes?.filter(S=>S!=null)??[];return p.sort((S,g)=>{let O=S.commit.authoredDate,E=g.commit.authoredDate;return(0,Oe.compareDesc)(new Date(O),new Date(E))}),{data:p,hasMore:c.commits.pageInfo.hasPreviousPage,cursor:c.commits.pageInfo.startCursor??void 0}},[e]),n=[...new Map((t??[]).map(b=>[b.commit.id,b])).values()];return(0,j.jsx)(h.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:a,children:n.map(b=>{let s=b.commit,l=new Date(s.authoredDate),c=[{date:l,tooltip:(0,Oe.format)(l,"EEEE d MMMM yyyy 'at' HH:mm")}];if(s.statusCheckRollup?.state){let S=he(s.statusCheckRollup.state);S&&c.unshift(S)}let p;if(s.author){let S={source:s.author.avatarUrl,mask:h.Image.Mask.Circle};p=s.author.name?{value:S,tooltip:s.author.name}:S}return(0,j.jsx)(h.List.Item,{title:s.message,subtitle:{value:s.abbreviatedOid,tooltip:s.oid},accessories:c,...p?{icon:p}:{},actions:(0,j.jsxs)(h.ActionPanel,{children:[(0,j.jsx)(h.Action.OpenInBrowser,{title:"Open Commit in Browser",url:s.url}),(0,j.jsx)(h.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:s.treeUrl}),(0,j.jsxs)(h.ActionPanel.Section,{children:[(0,j.jsx)(h.Action.CopyToClipboard,{content:s.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,j.jsx)(h.Action.CopyToClipboard,{content:s.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,j.jsx)(h.Action.CopyToClipboard,{content:s.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,j.jsx)(h.Action.CopyToClipboard,{content:s.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},s.id)})})}var Xt=require("node:crypto"),_=require("@raycast/api"),Be=require("@raycast/utils");var T=require("react/jsx-runtime"),Yt=100,Fr=4;function nt({pullRequest:e}){let{octokit:o}=D(),{data:t,isLoading:r,pagination:a}=(0,Be.useCachedPromise)((s,l,c)=>async({page:p})=>{let{data:S}=await o.pulls.listFiles({owner:s,repo:l,pull_number:c,per_page:Yt,page:p+1});return{data:S,hasMore:S.length===Yt}},[e.repository.owner.login,e.repository.name,e.number],{async onError(s){await(0,Be.showFailureToast)(s,{title:"Failed loading changed files"})}}),n=t??[],b="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,T.jsxs)(_.List,{isLoading:r,isShowingDetail:r||n.length>0,pagination:a,navigationTitle:`#${e.number} Diff`,children:[(0,T.jsx)(_.List.Section,{title:H(n.length,"file",{withNumber:!0}),subtitle:b,children:n.map(s=>{let l=Tt(s.status);return(0,T.jsx)(_.List.Item,{title:s.filename,icon:{value:l.icon,tooltip:l.tooltip},subtitle:s.previous_filename?{value:s.previous_filename,tooltip:`${s.previous_filename} \u2192 ${s.filename}`}:void 0,accessories:[{text:{value:`+${s.additions}`,color:_.Color.Green}},{text:{value:`\u2212${s.deletions}`,color:_.Color.Red}}],detail:(0,T.jsx)(_.List.Item.Detail,{markdown:jr(s)}),actions:(0,T.jsxs)(_.ActionPanel,{title:s.filename,children:[(0,T.jsx)(_.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${zr(s.filename)}`}),(0,T.jsx)(_.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,T.jsxs)(_.ActionPanel.Section,{children:[(0,T.jsx)(_.Action.CopyToClipboard,{content:s.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),s.patch?(0,T.jsx)(_.Action.CopyToClipboard,{content:s.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},s.sha+s.filename)})}),(0,T.jsx)(_.List.EmptyView,{icon:_.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,T.jsx)(_.ActionPanel,{children:(0,T.jsx)(_.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function jr(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:o,remainingLines:t}=wt(e.patch),r=kr(o),a=`${r}diff
${o}
${r}`;return t===0?a:`${a}

_\u2026 truncated, ${H(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function kr(e){let o=0;for(let[t]of e.matchAll(/`+/g))o=Math.max(o,t.length);return"`".repeat(Math.max(Fr,o+1))}function zr(e){return(0,Xt.createHash)("sha256").update(e).digest("hex")}var w=require("@raycast/api"),$=require("react/jsx-runtime"),Zt=({sortQuery:e,setSortQuery:o,data:t})=>o?(0,$.jsxs)(w.ActionPanel.Submenu,{title:"Sort by",icon:w.Icon.ArrowUp,shortcut:w.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,$.jsx)(Jt,{title:r,value:a,sortQuery:e??"",setSortQuery:o},a||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,$.jsx)(w.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,$.jsx)(Jt,{title:r,value:a,sortQuery:e??"",setSortQuery:o},a))})]}):(0,$.jsx)($.Fragment,{}),Jt=({title:e,value:o,sortQuery:t,setSortQuery:r})=>(0,$.jsx)(w.Action,{title:e,icon:t===o?{source:w.Icon.CheckCircle,tintColor:w.Color.Green}:w.Icon.Circle,onAction:()=>r(o)});var d=require("react/jsx-runtime");function Me({pullRequest:e,viewer:o,mutateList:t,mutateDetail:r,children:a,sortQuery:n,setSortQuery:b}){let{github:s}=D();async function l(){t&&await t(),r&&await r()}async function c(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await s.reopenPullRequest({nodeId:e.id}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(A){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed reopening pull request",message:C(A)})}}async function p(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await s.markPullRequestReadyForReview({nodeId:e.id}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(A){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:C(A)})}}async function S(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await s.closePullRequest({nodeId:e.id}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(A){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing pull request",message:C(A)})}}async function g(A){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await s.mergePullRequest({nodeId:e.id,method:A}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(B){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed merging pull request",message:C(B)})}}async function O(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await s.addPullRequestToMergeQueue({nodeId:e.id}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(A){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:C(A)})}}async function E(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await s.removePullRequestFromMergeQueue({nodeId:e.id}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(A){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:C(A)})}}async function K(A){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await s.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:A}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(B){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed enabling auto-merge",message:C(B)})}}async function ie(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await s.disablePullRequestAutoMerge({nodeId:e.id}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(A){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed disabling auto-merge",message:C(A)})}}async function te(A){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Assigning to me"});let B=e.assignees.nodes?.filter(F=>!!F).map(F=>F?.id)??[];await s.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...B,A]}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Assigned to me"})}catch(B){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed assigning to me",message:C(B)})}}async function ae(A){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Un-assigning from me"});let B=e.assignees.nodes?.filter(F=>!!F).map(F=>F?.id)??[];await s.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:B?.filter(F=>F!==A)}),await l(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Un-assigned from me"})}catch(B){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed un-assigning from me",message:C(B)})}}let N=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",z=!e.closed&&!e.merged,Ve=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===o?.login:!1,Ne=z&&e.isDraft&&Ve,se=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),ye=z&&e.repository.autoMergeAllowed,Pe=N||ye,Fe=q(o),Ee=e.assignees.nodes?.some(A=>A?.isViewer),{isOpenInBrowser:je}=(0,i.getPreferenceValues)(),Ce=(0,d.jsx)(i.Action.OpenInBrowser,{url:e.permalink}),[fe,ke]=je?[Ce,a]:[a,Ce];return(0,d.jsxs)(i.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[fe,ke,(0,d.jsx)(i.Action.Push,{icon:i.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,d.jsx)(Ye,{pullRequest:e,mutate:l})}),(0,d.jsx)(i.Action.Push,{icon:{source:"commit.svg",tintColor:i.Color.PrimaryText},title:"See Commits",shortcut:i.Keyboard.Shortcut.Common.Copy,target:(0,d.jsx)(rt,{pullRequest:e})}),(0,d.jsx)(i.Action.Push,{icon:i.Icon.CodeBlock,title:"View Diff",shortcut:i.Keyboard.Shortcut.Common.RemoveAll,target:(0,d.jsx)(nt,{pullRequest:e})}),(0,d.jsx)(i.Action.Push,{icon:i.Icon.Download,title:"Checkout Pull Request",shortcut:i.Keyboard.Shortcut.Common.OpenWith,target:(0,d.jsx)(at,{pullRequest:e})}),Pe&&(0,d.jsxs)(i.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,d.jsx)(d.Fragment,{children:e.isInMergeQueue?(0,d.jsx)(i.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>E()}):N?(0,d.jsx)(i.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>O()}):null}):N?(0,d.jsxs)(d.Fragment,{children:[e.repository.mergeCommitAllowed?(0,d.jsx)(i.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g("MERGE")}):null,e.repository.squashMergeAllowed?(0,d.jsx)(i.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>g("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,d.jsx)(i.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>g("REBASE")}):null]}):null,ye&&!e.autoMergeRequest&&se.length===1&&(0,d.jsx)(i.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>K(se[0])}),ye&&!e.autoMergeRequest&&se.length>1&&(0,d.jsx)(i.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},children:se.map(A=>(0,d.jsx)(i.Action,{title:_e(A),onAction:()=>K(A)},A))}),z&&e.autoMergeRequest&&(0,d.jsx)(i.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>ie()})]}),(0,d.jsxs)(i.ActionPanel.Section,{children:[(0,d.jsx)(Gr,{pullRequest:e,mutate:l}),o?(0,d.jsx)(i.Action,{title:Ee?"Unassign from Me":"Assign to Me",icon:Fe.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Ee?ae(o.id):te(o.id)}):null,(0,d.jsx)(Hr,{pullRequest:e,mutate:l}),(0,d.jsx)(Qr,{pullRequest:e,mutate:l}),(0,d.jsx)($r,{pullRequest:e,mutate:l}),(0,d.jsx)(Wr,{pullRequest:e,mutate:l})]}),(0,d.jsxs)(i.ActionPanel.Section,{children:[Ne?(0,d.jsx)(i.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>p()}):null,e.closed&&!e.merged?(0,d.jsx)(i.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},onAction:()=>c()}):null,e.closed?null:(0,d.jsx)(i.Action,{title:"Close Pull Request",style:i.Action.Style.Destructive,icon:i.Icon.XMarkCircle,onAction:()=>S()})]}),(0,d.jsxs)(i.ActionPanel.Section,{children:[(0,d.jsx)(i.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,d.jsx)(i.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,d.jsx)(i.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,d.jsx)(i.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,d.jsx)(i.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,d.jsxs)(i.ActionPanel.Section,{children:[(0,d.jsx)(Zt,{data:Bt,sortQuery:n,setSortQuery:b}),(0,d.jsx)(i.Action,{icon:i.Icon.ArrowClockwise,title:"Refresh",onAction:l,shortcut:i.Keyboard.Shortcut.Common.Refresh})]})]})}function Gr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,a]=(0,pe.useState)(!1),[n,b]=(0,pe.useState)(""),{data:s,isLoading:l}=(0,le.useCachedPromise)(async(p,S)=>t.repositoryCollaboratorsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number,searchQuery:S}),[e,n],{execute:r});async function c({id:p,text:S}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Requesting review",message:S}),await t.requestReview({pullRequestId:e.id,collaboratorId:p}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Requested review",message:S})}catch(g){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed requesting review",message:C(g)})}}return(0,d.jsx)(i.ActionPanel.Submenu,{title:"Request Review",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>a(!0),onSearchTextChange:b,isLoading:l,children:s?.repository?.collaborators?.nodes?.filter(p=>!p?.isViewer).map(p=>{if(!p)return null;let S=q(p);return(0,d.jsx)(i.Action,{title:S.text,icon:S.icon,onAction:()=>c({id:p.id,text:S.text})},p.id)})})}function Hr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,a]=(0,pe.useState)(!1),{data:n,isLoading:b}=(0,le.useCachedPromise)(async l=>t.repositoryCollaboratorsForPullRequests({owner:l.repository.owner.login,name:l.repository.name,pullRequestNumber:l.number}),[e],{execute:r});async function s({id:l,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding assignee",message:c});let p=n?.repository?.pullRequest?.assignees.nodes?.filter(S=>!!S).map(S=>S?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...p,l]}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added assignee",message:c})}catch(p){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding assignee",message:C(p)})}}return(0,d.jsx)(i.ActionPanel.Submenu,{title:"Add Assignee",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:b?(0,d.jsx)(i.Action,{title:"Loading\u2026"}):n?.repository?.collaborators?.nodes?.map(l=>{if(!l)return null;let c=q(l);return(0,d.jsx)(i.Action,{title:c.text,icon:c.icon,onAction:()=>s({id:l.id,text:c.text})},l.id)})})}function Qr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,a]=(0,pe.useState)(!1),{data:n,isLoading:b}=(0,le.useCachedPromise)(async l=>t.repositoryProjectsForPullRequests({owner:l.repository.owner.login,name:l.repository.name,pullRequestNumber:l.number}),[e],{execute:r});async function s({id:l,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:l}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added to project",message:c})}catch(p){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding to project",message:C(p)})}}return(0,d.jsx)(i.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:b?(0,d.jsx)(i.Action,{title:"Loading\u2026"}):n?.repository?.projectsV2.nodes?.map(l=>l?(0,d.jsx)(i.Action,{title:l.title,onAction:()=>s({id:l.id,text:l.title})},l.id):null)})}function $r({pullRequest:e,mutate:o}){let{github:t}=D(),[r,a]=(0,pe.useState)(!1),{data:n,isLoading:b}=(0,le.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:r});async function s(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing milestone",message:C(c)})}}async function l({id:c,text:p}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Setting milestone",message:p}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:c}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Milestone set",message:p})}catch(S){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed setting milestone",message:C(S)})}}return(0,d.jsx)(i.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:b?(0,d.jsx)(i.Action,{title:"Loading\u2026"}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i.Action,{title:"No Milestone",onAction:()=>s()}),n?.repository?.milestones?.nodes?.map(c=>c?(0,d.jsx)(i.Action,{title:c.title,onAction:()=>l({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}function Wr({pullRequest:e}){let{github:o}=D(),{data:t,isLoading:r}=(0,le.useCachedPromise)(async a=>{let s=(await o.commentsForPullRequest({owner:a.repository.owner.login,name:a.repository.name,number:a.number}))?.repository?.pullRequest?.comments.nodes?.filter(p=>p?.author?.login==="vercel");return s?.length?s.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,d.jsx)(d.Fragment,{children:r?(0,d.jsx)(i.Action,{title:"Loading\u2026"}):t&&(0,d.jsx)(i.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:i.Color.PrimaryText}})})}var f=require("react/jsx-runtime");function me({initialPullRequest:e,mutateList:o}){let{github:t}=D(),r=ee(),{data:a,isLoading:n,mutate:b}=(0,ea.useCachedPromise)(async g=>(await t.pullRequestDetails({nodeId:g})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let l=Ie(a),c=Ue(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),p=ve(a),S=vt(a);return(0,f.jsx)(P.Detail,{isLoading:n,markdown:s,navigationTitle:`#${a.number}`,metadata:(0,f.jsxs)(P.Detail.Metadata,{children:[(0,f.jsx)(P.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,f.jsxs)(P.Detail.Metadata.TagList,{title:"Status",children:[(0,f.jsx)(P.Detail.Metadata.TagList.Item,{...l}),a.autoMergeRequest&&(0,f.jsx)(P.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:P.Color.Yellow})]}),c?(0,f.jsx)(P.Detail.Metadata.Label,{title:"Checks",text:c.text,icon:P.Icon[c.icon]}):null,(0,f.jsx)(P.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,f.jsx)(P.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,f.jsx)(P.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,f.jsx)(P.Detail.Metadata.Label,{title:"Created",text:(0,ta.format)(new Date(a.createdAt),"dd MMM")}):null,(0,f.jsx)(P.Detail.Metadata.Label,{title:"Author",...p}),S.length>0?(0,f.jsx)(P.Detail.Metadata.TagList,{title:H(S.length,"Reviewer"),children:S.map(g=>g?(0,f.jsx)(P.Detail.Metadata.TagList.Item,{...g},g.id):null)}):null,a.assignees&&a.assignees.totalCount>0?(0,f.jsx)(P.Detail.Metadata.TagList,{title:H(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(g=>{if(!g)return null;let O=q(g);return(0,f.jsx)(P.Detail.Metadata.TagList.Item,{...O},g.id)})}):null,a.labels&&a.labels.totalCount>0?(0,f.jsx)(P.Detail.Metadata.TagList,{title:H(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(g=>g?(0,f.jsx)(P.Detail.Metadata.TagList.Item,{text:g.name,color:g.color},g.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,f.jsx)(P.Detail.Metadata.TagList,{title:H(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(g=>g?(0,f.jsx)(P.Detail.Metadata.TagList.Item,{text:g.title},g.id):null)}):null,a.milestone?(0,f.jsx)(P.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,f.jsx)(Me,{pullRequest:a,viewer:r,mutateList:o,mutateDetail:b})})}var aa=require("@raycast/utils");var qe=(0,aa.withAccessToken)(ft);var ra=require("@raycast/utils");function na(){let{github:e}=D(),r=["user:@me",...ee()?.organizations?.nodes?.flatMap(a=>a?.login?[`org:${a.login}`]:[])??[]].join(" ");return(0,ra.useCachedPromise)(async a=>{let b=(await Promise.allSettled(a.split(" ").map(s=>e.searchRepositories({query:`${s} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(s=>s.status==="fulfilled"?s.value.search.nodes:[]);return[...new Map(b.map(s=>[s.id,s])).values()].sort((s,l)=>new Date(l.updatedAt).getTime()-new Date(s.updatedAt).getTime())},[r])}var R=require("react/jsx-runtime"),ot=e=>e?e.reduce((o,t)=>(t?.id&&t?.name&&o.push({id:t.id,name:t.name}),o),[]):[],oa=(e,o,t)=>{if(!t||e.some(n=>n.name===t))return e;let a=o.find(n=>n.name===t);return a?[...e,a]:[...e,{id:`virtual-${t}`,name:t}]};function it({draftValues:e}){let{push:o}=(0,I.useNavigation)(),{data:t}=na(),{github:r}=D(),[a,n]=(0,ne.useState)(""),[b,s]=(0,ne.useState)(""),{handleSubmit:l,itemProps:c,values:p,setValue:S,reset:g,focus:O}=(0,k.useForm)({async onSubmit(y){let U=await(0,I.showToast)({style:I.Toast.Style.Animated,title:"Creating pull request"});try{let ue=(await r.createPullRequest({repositoryId:y.repository,from:y.from,into:y.into,title:y.title,body:y.description,isDraft:y.draft}))?.createPullRequest?.pullRequest?.id;if(ue){let ua=await r.initPullRequest({pullRequestId:ue,reviewersIds:y.reviewers,assigneeIds:y.assignees,labelsIds:y.labels,milestoneId:y.milestone||null});await Promise.all(y.projects.map(Ge=>r.addPullRequestToProject({pullRequestId:ue,projectId:Ge})));let ze=ua?.updatePullRequest?.pullRequest;if(U.style=I.Toast.Style.Success,U.title="Created pull request",y.autoMerge)try{await r.enablePullRequestAutoMerge({nodeId:ue,mergeMethod:y.autoMergeMethod||te[0]})}catch(Ge){U.style=I.Toast.Style.Success,U.title="Created pull request, but auto-merge failed",U.message=C(Ge)}ze&&(U.primaryAction={title:"Open Pull Request",shortcut:I.Keyboard.Shortcut.Common.OpenWith,onAction:()=>o((0,R.jsx)(me,{initialPullRequest:ze}))},U.secondaryAction={title:"Copy URL",shortcut:I.Keyboard.Shortcut.Common.Copy,onAction:()=>I.Clipboard.copy(ze.permalink)})}g({title:"",from:"",into:"",draft:!1,autoMerge:!1,autoMergeMethod:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:""}),O("repository")}catch(J){U.style=I.Toast.Style.Failure,U.title="Failed creating pull request",U.message=C(J)}},initialValues:{repository:e?.repository??"",from:e?.from??"",into:e?.into??"",draft:e?.draft??!1,autoMerge:e?.autoMerge??!1,autoMergeMethod:e?.autoMergeMethod??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??""},validation:{repository:k.FormValidation.Required,from:k.FormValidation.Required,into:k.FormValidation.Required,title:k.FormValidation.Required}}),{data:E,isLoading:K}=(0,k.useCachedPromise)(y=>{let U=t?.find(J=>J.id===y);return U?r.dataForRepository({owner:U.owner.login,name:U.name}):Promise.resolve(null)},[p.repository],{execute:!!p.repository}),ie=E?.repository?.autoMergeAllowed??!1,te=[E?.repository?.mergeCommitAllowed&&"MERGE",E?.repository?.squashMergeAllowed&&"SQUASH",E?.repository?.rebaseMergeAllowed&&"REBASE"].filter(Boolean),ae=E?.repository?.defaultBranchRef,N=ae?.name??"",z=E?.repository?.collaborators?.nodes,Ve=z?.filter(y=>!y?.isViewer),Ne=E?.repository?.labels?.nodes,se=E?.repository?.projectsV2?.nodes,ye=E?.repository?.milestones?.nodes,Pe=(y,U)=>{let J=t?.find(ue=>ue.id===y);return J?r.searchRepositoryBranches({owner:J.owner.login,name:J.name,query:U.trim()}):Promise.resolve(null)},{data:Fe,isLoading:Ee}=(0,k.useCachedPromise)(Pe,[p.repository,a],{execute:!!p.repository&&a.trim().length>0}),{data:je,isLoading:Ce}=(0,k.useCachedPromise)(Pe,[p.repository,b],{execute:!!p.repository&&b.trim().length>0}),fe=ot(E?.repository?.refs?.nodes),ke=ot(Fe?.repository?.refs?.nodes??E?.repository?.refs?.nodes),A=oa(ke,fe,p.from),B=ot(je?.repository?.refs?.nodes??E?.repository?.refs?.nodes),F=oa(B.filter(y=>y.name!==p.from),fe,p.into);return(0,ne.useEffect)(()=>{let y=E?.repository?.pullRequestTemplates?.[0];y&&y.body&&!p.description&&S("description",y.body),ae&&S("into",ae.name)},[E]),(0,ne.useEffect)(()=>{p.from&&p.into&&p.from===p.into&&(N&&N!==p.from?S("into",N):S("into",""))},[p.from,p.into,N]),(0,ne.useEffect)(()=>{S("from",""),S("into",""),S("description",""),S("reviewers",[]),S("assignees",[]),S("labels",[]),S("projects",[]),S("milestone","")},[p.repository]),(0,R.jsxs)(I.Form,{actions:(0,R.jsx)(I.ActionPanel,{children:(0,R.jsx)(I.Action.SubmitForm,{onSubmit:l,title:"Create Pull Request"})}),enableDrafts:!0,isLoading:K,children:[(0,R.jsx)(I.Form.Dropdown,{...c.repository,title:"Repository",storeValue:!0,children:t?.map(y=>(0,R.jsx)(I.Form.Dropdown.Item,{title:y.nameWithOwner,value:y.id,icon:{source:y.owner.avatarUrl,mask:I.Image.Mask.Circle}},y.id))}),(0,R.jsx)(I.Form.Dropdown,{...c.from,title:"From",isLoading:Ee,throttle:!0,onSearchTextChange:n,children:A?A.map(y=>y?(0,R.jsx)(I.Form.Dropdown.Item,{title:y.name,value:y.name},y?.id):null):null}),(0,R.jsx)(I.Form.Dropdown,{...c.into,title:"Into",storeValue:!0,isLoading:Ce,throttle:!0,onSearchTextChange:s,children:F?F.map(y=>y?(0,R.jsx)(I.Form.Dropdown.Item,{title:y.name,value:y.name},y?.id):null):null}),(0,R.jsx)(I.Form.Checkbox,{...c.draft,label:"As draft"}),ie&&(0,R.jsx)(I.Form.Checkbox,{...c.autoMerge,label:"Enable auto-merge"}),ie&&p.autoMerge&&te.length>1&&(0,R.jsx)(I.Form.Dropdown,{...c.autoMergeMethod,title:"Auto-merge Method",children:te.map(y=>(0,R.jsx)(I.Form.Dropdown.Item,{title:_e(y),value:y},y))}),(0,R.jsx)(I.Form.Separator,{}),(0,R.jsx)(I.Form.TextField,{...c.title,title:"Title",placeholder:"Pull request title"}),(0,R.jsx)(I.Form.TextArea,{...c.description,placeholder:"Pull request description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,R.jsx)(I.Form.TagPicker,{...c.reviewers,title:"Reviewers",children:Ve?.map(y=>{if(!y)return null;let U=q(y);return(0,R.jsx)(I.Form.TagPicker.Item,{icon:U.icon,title:U.text,value:y.id},y.id)})}),(0,R.jsx)(I.Form.TagPicker,{...c.assignees,title:"Assignees",children:z?.map(y=>{if(!y)return null;let U=q(y);return(0,R.jsx)(I.Form.TagPicker.Item,{icon:U.icon,title:U.text,value:y.id},y.id)})}),(0,R.jsx)(I.Form.TagPicker,{...c.labels,title:"Labels",children:Ne?.map(y=>y?(0,R.jsx)(I.Form.TagPicker.Item,{title:y.name,value:y.id,icon:{source:I.Icon.Dot,tintColor:y.color}},y.id):null)}),(0,R.jsx)(I.Form.TagPicker,{...c.projects,title:"Projects",children:se?.map(y=>y?(0,R.jsx)(I.Form.TagPicker.Item,{title:y.title,value:y.id},y.id):null)}),(0,R.jsxs)(I.Form.Dropdown,{...c.milestone,title:"Milestone",children:[(0,R.jsx)(I.Form.Dropdown.Item,{value:"",title:"None"}),ye?.map(y=>y?(0,R.jsx)(I.Form.Dropdown.Item,{title:y.title,value:y.id},y.id):null)]})]})}var ko=qe(it);var ce=require("react/jsx-runtime");function st({error:e}){return e?(0,ce.jsx)(X.List.EmptyView,{icon:X.Icon.Warning,title:"Failed to Load Pull Requests",description:C(e)}):(0,ce.jsx)(X.List.EmptyView,{title:"No pull requests found",actions:(0,ce.jsx)(X.ActionPanel,{children:(0,ce.jsx)(X.Action.Push,{title:"Create Pull Request",target:(0,ce.jsx)(it,{})})})})}var V=require("@raycast/api"),ut=require("date-fns"),ia=require("react");var Re=require("react/jsx-runtime");function pt({pullRequest:e,viewer:o,mutateList:t,sortQuery:r,setSortQuery:a,showAuthor:n=!1}){let b=new Date(e.updatedAt),s=(0,ia.useMemo)(()=>ht(e),[e]),l=n?ve(e):null,c=Ie(e),p=Ot(e.reviewDecision),S=[{text:(0,ut.format)(b,"MMM dd"),tooltip:`Updated: ${(0,ut.format)(b,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(S.unshift({text:{value:`${s}`,color:s>0?V.Color.PrimaryText:V.Color.SecondaryText},icon:V.Icon.Bubble}),S.unshift(p??{icon:{source:V.Icon.Circle,tintColor:V.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&S.unshift({tag:{value:"Auto-merge",color:V.Color.Yellow}}),e.commits.nodes){let O=e.commits.nodes[0]?.commit.statusCheckRollup?.state,E=O?he(O):null;E&&S.unshift(E)}l&&S.splice(S.length-1,0,{icon:l.icon,tooltip:`Author: ${l.text}`});let g=[`${e.number}`];return e.author?.login&&g.push(e.author.login),(0,Re.jsx)(V.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:c.icon,tooltip:`Status: ${c.text}`},keywords:g,accessories:S,actions:(0,Re.jsx)(Me,{pullRequest:e,viewer:o,mutateList:t,sortQuery:r,setSortQuery:a,children:(0,Re.jsx)(V.Action.Push,{title:"Show Details",icon:V.Icon.Sidebar,target:(0,Re.jsx)(me,{initialPullRequest:e,viewer:o,mutateList:t})})})},e.id)}var v=require("@raycast/api");var W=require("react/jsx-runtime");function lt(e){let o=ee(),t=o?.organizations?.nodes?.filter(n=>n!=null)??[],r=t.map(n=>n.login),a=t.length>1;return(0,W.jsxs)(v.List.Dropdown,{tooltip:"Filter Repositories",onChange:e.onFilterChange,storeValue:!0,children:[(0,W.jsxs)(v.List.Dropdown.Section,{children:[(0,W.jsx)(v.List.Dropdown.Item,{title:"All Repositories",icon:v.Icon.List,value:""}),o&&t.length>0?(0,W.jsx)(v.List.Dropdown.Item,{title:"My Repositories",icon:v.Icon.Person,value:Xe({userLogin:o.login,orgLogins:r})}):null,a?(0,W.jsx)(v.List.Dropdown.Item,{title:"My Organizations",icon:v.Icon.Building,value:Xe({orgLogins:r})}):null]}),(0,W.jsxs)(v.List.Dropdown.Section,{children:[o?(0,W.jsx)(v.List.Dropdown.Item,{icon:{source:o.avatarUrl??v.Icon.PersonCircle,mask:v.Image.Mask.Circle},title:o.login,value:`user:${o.login}`}):null,t.map(n=>(0,W.jsx)(v.List.Dropdown.Item,{icon:{source:n.avatarUrl??v.Icon.PersonCircle,mask:v.Image.Mask.Circle},title:n.login,value:`org:${n.login}`},n.login))]})]})}var oe=require("react/jsx-runtime");function Kr(){let{github:e}=D(),o=ee(),{defaultSearchTerms:t}=(0,Ae.getPreferenceValues)(),[r,a]=(0,ct.useState)((0,sa.trim)(t)+" "),[n,b]=(0,Le.useCachedState)("sort-query",qt,{cacheNamespace:"github-search-pr"}),[s,l]=(0,ct.useState)(null),{data:c,isLoading:p,error:S,mutate:g,pagination:O}=(0,Le.useCachedPromise)((K,ie,te)=>async({cursor:ae})=>{let N=await e.searchPullRequests({numberOfItems:Dt(),query:`is:pr archived:false ${te} ${ie} ${K}`,after:ae});return{data:N.search.edges?.map(z=>z?.node).filter(z=>z!=null)??[],hasMore:N.search.pageInfo.hasNextPage,cursor:N.search.pageInfo.endCursor??void 0}},[r,s,n],{keepPreviousData:!0}),E=Lt(c??[]);return(0,oe.jsxs)(Ae.List,{isLoading:p,searchBarPlaceholder:"Globally search pull requests across repositories",searchBarAccessory:(0,oe.jsx)(lt,{onFilterChange:l}),searchText:r,onSearchTextChange:a,throttle:!0,pagination:O,children:[c?(0,oe.jsx)(Ae.List.Section,{title:r?"Search Results":"Created Recently",subtitle:H(E.length,"pull request",{withNumber:!0}),children:E.map(K=>(0,oe.jsx)(pt,{showAuthor:!0,pullRequest:K,viewer:o,mutateList:g,sortQuery:n,setSortQuery:b},K.id))}):null,(0,oe.jsx)(st,{error:S})]})}var Yr=qe(Kr);
