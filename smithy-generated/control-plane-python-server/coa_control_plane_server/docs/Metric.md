# Metric

A metric of any kind, as the `models` member of a read answers it. Exactly one body member (`sql`, `sparql`, `fragment` or `aggregate`) is set. Schema the caller may not see is withheld inside it, and the body member stays: SQL text, tables, fragment specs, datasets and fields need `viewSource`; SPARQL text and ontology concepts need `viewOntology`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**metric_id** | **str** | The stable id: never reused, the same before and after a metric-store metric is adopted. | 
**name** | **str** | Metric name: alphanumeric + underscores, 1-128 chars. | 
**label** | **str** | Display-only label for the metric. Absent when the metric has none. | [optional] 
**description** | **str** | Human-readable description of what the metric measures. | [optional] 
**kind** | [**MetricKind**](MetricKind.md) |  | 
**unit** | **str** | Unit of measure for the metric value (e.g. \&quot;USD\&quot;, \&quot;count\&quot;). | [optional] 
**return_type** | **str** | Data type of the value the metric returns (e.g. \&quot;integer\&quot;, \&quot;decimal\&quot;). | [optional] 
**default_time_grain** | [**TimeGrain**](TimeGrain.md) |  | [optional] 
**ai_context** | [**MetricAiContext**](MetricAiContext.md) |  | [optional] 
**ontology_concepts** | **List[str]** | Ontology concept URIs this metric is associated with. | [optional] 
**defined_by** | **str** | Set by server — principal who created the metric. | [optional] 
**effective_from** | **str** | Set by server — date the metric became effective. | [optional] 
**revision** | **float** | The metric&#39;s current revision. | 
**sql** | [**MetricSqlBody**](MetricSqlBody.md) |  | [optional] 
**sparql** | [**MetricSparqlBody**](MetricSparqlBody.md) |  | [optional] 
**fragment** | [**MetricFragmentBody**](MetricFragmentBody.md) |  | [optional] 
**aggregate** | [**MetricAggregateBody**](MetricAggregateBody.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.metric import Metric

# TODO update the JSON string below
json = "{}"
# create an instance of Metric from a JSON string
metric_instance = Metric.from_json(json)
# print the JSON string representation of the object
print(Metric.to_json())

# convert the object into a dict
metric_dict = metric_instance.to_dict()
# create an instance of Metric from a dict
metric_from_dict = Metric.from_dict(metric_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


